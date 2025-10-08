import { defineBlock, defineFlow, FlowBuilder } from '@autoflow/dsl';

// A block that takes a userId (number) and returns a user object.
const fetchUserBlock = defineBlock<{ userId: number }, { id: number; name: string; email: string }>({
    async run(input: { userId: number }) { return { id: input.userId, name: 'John Doe', email: 'john@email.com' }; }
});

// A block that takes a user's email (string) and sends a notification.
const sendEmailBlock = defineBlock<string, { success: boolean }>({
    async run(input: string) {
        console.log(`Sending email to ${input}`);
        return { success: true };
    }
});

// A block that takes a user OBJECT and gets their name.
const getNameBlock = defineBlock<{ name: string }, string>({
    async run(input: { name: string }) { return input.name }
});

// --- Flow Definition ---

// This entire `defineFlow` call is our test.
const myFlow = defineFlow((b: FlowBuilder) => {
    const fetchUser = b.addNode('fetchUser', fetchUserBlock);
    const getName = b.addNode('getName', getNameBlock);
    const sendEmail = b.addNode('sendEmail', sendEmailBlock);

    // ✅ VALID Connection: The output of getName (string)
    // is assignable to the input of sendEmail (string).
    // If you hover over `connect`, TypeScript should be happy.
    b.connect(getName, sendEmail, 'OK');


    // ❌ INVALID Connection: The output of fetchUser ({ id, name, email })
    // is NOT assignable to the input of sendEmail (string).
    // This line should have a red squiggly underneath. The error will say
    // something like: Argument of type '"ERROR: ..."' is not assignable to parameter of type '"OK"'.

    b.connect(fetchUser, sendEmail, 'OK');

});