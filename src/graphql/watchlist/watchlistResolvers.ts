import {
  addToWatchlist,
  markWatched,
  removeFromWatchlist,
  getWatchlist,
} from "../../services/watchlistServices";

const watchlistResolvers = {
  Query: {
    watchlist: (_: any, { user_id }: { user_id: string }) =>
      getWatchlist(user_id),
  },
  Mutation: {
    addToWatchlist: (_: any, args: any) =>
      addToWatchlist(args.user_id, args.episode_id, args.note),
    markWatched: (
      _: any,
      {
        user_id,
        episode_id,
        watched,
      }: { user_id: string; episode_id: string; watched: boolean }
    ) => markWatched(user_id, episode_id, watched),
    removeFromWatchlist: (
      _: any,
      { user_id, episode_id }: { user_id: string; episode_id: string }
    ) => removeFromWatchlist(user_id, episode_id),
  },
};
export default watchlistResolvers;
