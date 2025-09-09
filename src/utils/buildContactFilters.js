export const buildContactFilters = (query) => {
  return {
    type: query.type,
    isFavourite: query.isFavourite,
  };
};
