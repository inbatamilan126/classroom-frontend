import { createSimpleRestDataProvider } from "@refinedev/rest/simple-rest";
import { API_URL } from "./constants";
import {BaseRecord, CrudFilters, CrudSort, DataProvider, GetListParams, GetListResponse} from "@refinedev/core";
import { mockSubjects } from "@/mocks/subjects";
import type { Subject } from "@/types";
// export const { dataProvider, kyInstance } = createSimpleRestDataProvider({
//   apiURL: API_URL,
// });

const filterSubjects = (subjects: Subject[], filters?: CrudFilters): Subject[] => {
  if (!filters?.length) return subjects;

  return subjects.filter((subject) =>
    filters.every((filter) => {
      if (!('field' in filter)) return true;

      const value = subject[filter.field as keyof Subject];

      switch (filter.operator) {
        case 'eq':
          return value === filter.value;
        case 'contains':
          return String(value).toLowerCase().includes(String(filter.value).toLowerCase());
        default:
          return true;
      }
    })
  );
};

const sortSubjects = (subjects: Subject[], sorters?: CrudSort[]): Subject[] => {
  if (!sorters?.length) return subjects;

  return [...subjects].sort((a, b) => {
    for (const { field, order } of sorters) {
      const aValue = a[field as keyof Subject];
      const bValue = b[field as keyof Subject];

      if (aValue === bValue) continue;

      const result =
        typeof aValue === 'number' && typeof bValue === 'number'
          ? aValue - bValue
          : String(aValue).localeCompare(String(bValue));

      return order === 'desc' ? -result : result;
    }

    return 0;
  });
};

export const dataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({ resource, pagination, filters, sorters } : GetListParams): Promise<GetListResponse<TData>> => {
    if (resource !== 'subjects') {
      return {
        data: [] as TData[],
        total: 0,
      };
    }

    const filtered = filterSubjects(mockSubjects, filters);
    const sorted = sortSubjects(filtered, sorters);
    const total = sorted.length;

    const current = pagination?.currentPage ?? 1;
    const pageSize = pagination?.pageSize ?? 10;
    const start = (current - 1) * pageSize;

    return {
      data: sorted.slice(start, start + pageSize) as unknown as TData[],
      total,
    }
  },

  getOne: async () => { throw new Error('This function is not present in the mock') },
  create: async () => { throw new Error('This function is not present in the mock') },
  update: async () => { throw new Error('This function is not present in the mock') },
  deleteOne: async () => { throw new Error('This function is not present in the mock') },

  getApiUrl: () => '',
}
