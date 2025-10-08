import type { Block, Flow, Node } from '@autoflow/core';

// defineBlock is a simple factory function.
// It takes a `run` implementation and returns an object conforming to the Block interface.
export function defineBlock<Input, Output>(
    config: { run: (input: Input) => Promise<Output> }
): Block<Input, Output> {
    return {
        __type: 'Block',
        run: config.run,
        _input: undefined as any,  // These properties are for type inference only
        _output: undefined as any,
    };
}


// This is the core of our DSL for Week 1.
export class FlowBuilder {
    private nodes: Node<any>[] = [];
    private edges: any[] = []; // We will type this properly next

    addNode<B extends Block>(id: string, block: B): Node<B> {
        const node = { id, block };
        this.nodes.push(node);
        return node;
    }

    // This is our signature move.
    // By using generics, we can enforce that the Output of the source node
    // is assignable to the Input of the target node.
    connect<SourceBlock extends Block, TargetBlock extends Block>(
        source: Node<SourceBlock>,
        target: Node<TargetBlock>,
        // This assertion is the key: it tells TypeScript to fail if types don't align.
        _assertion: SourceBlock['_output'] extends TargetBlock['_input'] ? 'OK' : 'ERROR: Output of source cannot be assigned to Input of target'
    ) {
        // We will refine the connection logic later. For now, just record the edge.
        this.edges.push({
            sourceNodeId: source.id,
            targetNodeId: target.id,
        });
    }

    build(): Flow {
        return { nodes: this.nodes, edges: this.edges };
    }
}

// defineFlow provides the builder to the user.
export function defineFlow(builderCallback: (b: FlowBuilder) => void): Flow {
    const builder = new FlowBuilder();
    builderCallback(builder);
    return builder.build();
}