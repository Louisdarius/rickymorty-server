import {
  addComment,
  deleteComment,
  getComments,
  getCommentsByUser,
} from "../../services/commentServices";

const commentResolvers = {
  Query: {
    comments: (
      _: any,
      {
        entity_id,
        entity_type,
      }: {
        entity_id: string;
        entity_type: "character" | "episode" | "location";
      }
    ) => getComments(entity_id, entity_type),
    commentsByUser: (_: any, { user_id }: { user_id: string }) =>
      getCommentsByUser(user_id),
  },
  Mutation: {
    addComment: (
      _: any,
      args: {
        user_id: string;
        entity_id: string;
        entity_type: "character" | "episode" | "location";
        text: string;
      }
    ) => addComment(args.user_id, args.entity_id, args.entity_type, args.text),
    deleteComment: (_: any, { id }: { id: string }) => deleteComment(id),
  },
  Comment: {
    created_at: (parent: any) => {
      // Convert timestamp to ISO string if it's a number
      if (typeof parent.created_at === 'number') {
        return new Date(parent.created_at).toISOString();
      }
      return parent.created_at;
    },
  },
};

export default commentResolvers;
