import { useStore } from "@nanostores/preact";
import { useCallback, useLayoutEffect, useRef, useState } from "preact/hooks";

import Paginator from "./Paginator/Paginator";
import CardsView from "./CardsView/CardsView";
import TableView from "./TableView/TableView";
import JumpToCheckpointButton from "../JumpToCheckpointButton/JumpToCheckpointButton";

import {
  INITIAL_PAGINATION,
  jumpToCheckpoint,
  scrollDownCatalog,
  scrollToCompany,
  type CompanyCatalogProps,
} from "./helpers";

import { getPaginateData } from "./getPaginateData";
import type { Pagination } from "../interfaces/pagination";

import "./catalog.css";
import { $focusCompany, toggleFocusCompany } from "../../stores/focus-company";
import { useHydrated } from "./hooks/useHydrated";
import { $companyId } from "../../stores/company-id";

export default function CompanyCatalog({ data }: CompanyCatalogProps) {
  const [pagination, setPagination] = useState<Pagination>(INITIAL_PAGINATION);
  const isFirstRender = useRef(true);

  const storedId = useStore($companyId);
  const hydrated = useHydrated();
  const id = hydrated ? storedId : "";
  const focusCompany = useStore($focusCompany);

  const handleChangePage = useCallback(
    (nextPage: number) => {
      const TOTAL_PAGES = Math.ceil(data.length / pagination.perPage);
      if (nextPage < 1 || nextPage > TOTAL_PAGES) return;
      setPagination((prevState) => ({
        ...prevState,
        currentPage: nextPage,
      }));
    },
    [pagination],
  );

  const handleChangePerPage = useCallback((nextPerPage: number) => {
    setPagination({
      currentPage: 1,
      perPage: nextPerPage,
    });
  }, []);

  useLayoutEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (focusCompany) {
      scrollToCompany();
      toggleFocusCompany();
    } else {
      scrollDownCatalog();
    }
  }, [pagination.currentPage, pagination.perPage, focusCompany]);

  const paginateData = getPaginateData(
    data,
    pagination.currentPage,
    pagination.perPage,
  );

  return (
    <>
      <JumpToCheckpointButton
        companyId={id}
        handleJumpToCheckpoint={() => {
          if (!Boolean(id)) return;
          jumpToCheckpoint(id, data, pagination, setPagination);
          toggleFocusCompany();
        }}
      />
      <div id="catalog-container">
        <TableView data={paginateData} id={id} />
        <CardsView data={paginateData} id={id} />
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
