import express from "express";
import cors from "cors";
import { graphqlHTTP } from "express-graphql";
import schema from "./graphql/index"; // Adjust the path as necessary

const app = express();
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use(cors());
app.use(
  "/graphql",
  graphqlHTTP({
    schema: schema,
    graphiql: true, // Enable GraphiQL interface
  })
);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
