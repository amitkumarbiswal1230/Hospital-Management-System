// Shared pagination + search + sort helper used by every list endpoint.
// Returns { data, pagination } in the exact shape the frontend expects.
const paginate = async (model, { query = {}, searchFields = [], search, page = 1, limit = 10, sort = '-createdAt', populate = [] }) => {
  const filters = { ...query }

  if (search && searchFields.length) {
    filters.$or = searchFields.map((field) => ({ [field]: { $regex: search, $options: 'i' } }))
  }

  const pageNum = Math.max(1, parseInt(page, 10) || 1)
  const limitNum = Math.max(1, parseInt(limit, 10) || 10)
  const skip = (pageNum - 1) * limitNum

  let queryBuilder = model.find(filters).sort(sort).skip(skip).limit(limitNum)
  populate.forEach((p) => { queryBuilder = queryBuilder.populate(p) })

  const [data, total] = await Promise.all([
    queryBuilder.exec(),
    model.countDocuments(filters),
  ])

  return {
    data,
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum) || 1,
    },
  }
}

module.exports = paginate
