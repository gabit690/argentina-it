import { useCallback, useLayoutEffect, useRef, useState } from "preact/hooks";

import Paginator from "./Paginator/Paginator";
import CardsView from "./CardsView/CardsView";
import TableView from "./TableView/TableView";

import { getPaginateData } from "./getPaginateData";

import type { Company } from "../../utils/getCompanies";
import type { Pagination } from "../interfaces/pagination";

import "./catalog.css";
import JumpToCheckpointButton from "../JumpToCheckpointButton/JumpToCheckpointButton";

interface CompanyCatalogProps {
  data: readonly Company[];
}

const INITIAL_PAGINATION: Pagination = {
  currentPage: 1,
  perPage: 10,
};

export default function CompanyCatalog({ data }: CompanyCatalogProps) {
  const [pagination, setPagination] = useState<Pagination>(INITIAL_PAGINATION);
  const isFirstRender = useRef(true);

  const TOTAL_PAGES = Math.ceil(data.length / pagination.perPage);

  const handleChangePage = useCallback(
    (nextPage: number) => {
      if (nextPage < 1 || nextPage > TOTAL_PAGES) return;
      setPagination((prevState) => ({
        ...prevState,
        currentPage: nextPage,
      }));
    },
    [TOTAL_PAGES],
  );

  const handleChangePerPage = useCallback((nextPerPage: number) => {
    setPagination({
      currentPage: 1,
      perPage: nextPerPage,
    });
  }, []);

  const paginateData = getPaginateData(
    data,
    pagination.currentPage,
    pagination.perPage,
  );

  useLayoutEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const body = document.body;
    const catalog = document.getElementById("catalog-container");

    if (!catalog) return;

    const catalogHeight = catalog.getBoundingClientRect().height;
    const viewportHeight = window.innerHeight;

    body.scrollIntoView({
      behavior: "instant",
      block: catalogHeight >= viewportHeight ? "start" : "end",
    });
  }, [pagination.currentPage, pagination.perPage]);

  return (
    <>
      <JumpToCheckpointButton
        handleJumpToCheckpoint={() => console.log("PORTAL")}
      />
      <div id="catalog-container">
        <TableView data={paginateData} />
        <CardsView data={paginateData} />
        <Paginator
          dataLength={data.length}
          currentPage={pagination.currentPage}
          perPage={pagination.perPage}
          onChangePage={handleChangePage}
          onChangePerPage={handleChangePerPage}
        />
      </div>
    </>
  );
}
