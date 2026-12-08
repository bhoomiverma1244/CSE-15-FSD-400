
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

// Define GraphQL Schema
const schema = buildSchema(`
    type Student {
        id: ID
        name: String
        age: Int
        branch: String
    }

    type Query {
        hello: String
        getStudent(id: ID!): Student
    }
`);

// Sample data
const students = [
    { id: '1', name: 'Bhoomi', age: 20, branch: 'CSE' },
    { id: '2', name: 'Rahul', age: 21, branch: 'CSE' }
];

// Define Resolver Functions
const root = {
    hello: () => {
        return "Hello GraphQL!";
    },

    getStudent: ({ id }) => {
        return students.find(student => student.id === id);
    }
};

// GraphQL endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start server
app.listen(4000, () => {
    console.log("Server running at http://localhost:4000/graphql");
});
