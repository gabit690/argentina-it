import type { Company } from "../../utils/getCompanies";
import type { Pagination } from "../interfaces/pagination";

export interface CompanyCatalogProps {
  data: readonly Company[];
}

export const INITIAL_PAGINATION: Pagination = {
  currentPage: 1,
  perPage: 10,
};

export const scrollDownCatalog = () => {
  const body = document.body;
  const catalog = document.getElementById("catalog-container");

  if (!catalog) return;

  const catalogHeight = catalog.getBoundingClientRect().height;
  const viewportHeight = window.innerHeight;

  body.scrollIntoView({
    behavior: "instant",
    block: catalogHeight >= viewportHeight ? "start" : "end",
  });
};

export const scrollToCompany = () => {
  let companyContainer = null;
  if (window.innerWidth < 800) {
    companyContainer = document.querySelector('div[data-checkpoint="true"]');
  } else {
    companyContainer = document.querySelector('tr[data-checkpoint="true"]');
  }
  if (!companyContainer) return;
  companyContainer.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
};

export function jumpToCheckpoint(
  companyId: string | null,
  data: readonly Company[],
  pagination: Pagination,
  setPagination: (pagination: Pagination) => void,
) {
  const companyPosition = data.findIndex((data) => data.name === companyId) + 1;
  if (companyPosition === 0) return;
  const companyPage = Math.ceil(companyPosition / pagination.perPage);
  setPagination({ ...pagination, currentPage: companyPage });
}
