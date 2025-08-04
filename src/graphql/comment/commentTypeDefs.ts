import gql from "graphql-tag";

const CommentTypeDefs = gql`
  enum EntityType {
    character
    episode
    location
  }

  type Comment {
    id: ID!
    user_id: ID!
    entity_id: ID!
    entity_type: EntityType!
    text: String!
    created_at: String!
  }

  type Query {
    comments(entity_id: ID!, entity_type: EntityType!): [Comment!]!
    commentsByUser(user_id: ID!): [Comment!]!
  }

  type Mutation {
    addComment(
      user_id: ID!
      entity_id: ID!
      entity_type: EntityType!
      text: String!
    ): Comment!
    deleteComment(id: ID!): Boolean!
  }
`;
export default CommentTypeDefs;
