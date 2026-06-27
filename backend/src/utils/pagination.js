import { DEFAULT_PAGE_LIMIT } from './constants.js';

export const getPaginationOptions = (query) => {
  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || DEFAULT_PAGE_LIMIT;
  const skip = (page - 1) * limit;

  return { page, limit, skip };
};

export const formatPaginationResponse = (data, totalItems, page, limit) => {
  const totalPages = Math.ceil(totalItems / limit);
  return {
    items: data,
    meta: {
      totalItems,
      totalPages,
      currentPage: page,
      itemsPerPage: limit,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    }
  };
};
