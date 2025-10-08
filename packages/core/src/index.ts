// A Block represents a single, reusable unit of work.
// It is defined by its Input and Output schemas (which will be Zod schemas later).
// For now, we use `unknown` as a placeholder.
export interface Block<Input = any, Output = any> {
    // A unique identifier to help with type inference.
    __type: 'Block';

    // Placeholder for the actual function that does the work.
    // We won't implement this logic until Week 2.
    run: (input: Input) => Promise<Output>;

    // We'll use these to hold the type information. They are never assigned a value.
    _input: Input;
    _output: Output;
}

// A Node is a specific instance of a Block within a Flow.
// It has a unique ID within the flow.
export interface Node<B extends Block> {
    id: string;
    block: B;
}

// An Edge represents a connection between two nodes.
// It connects a specific output of a source node to a specific input of a target node.
export interface Edge {
    sourceNodeId: string;
    // Note: For now, we assume a block has one output. We'll expand this later.

    targetNodeId: string;
    // Note: For now, we assume a block has one input.
}

// A Flow is the complete graph of nodes and edges.
export interface Flow {
    nodes: Node<any>[];
    edges: Edge[];
}