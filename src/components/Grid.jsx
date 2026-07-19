import { RevoGrid } from "@revolist/react-datagrid";
import { useMemo, useState } from "react";

import {
  columnTypeRenderer,
  InfinityScrollPlugin,
  AdvanceFilterPlugin,
} from "@revolist/revogrid-pro";
import NumberColumnType from "@revolist/revogrid-column-numeral";
import "@revolist/revogrid-pro/dist/revogrid-pro.css";

function Grid() {
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const columns = useMemo(
    () => [
      {
        name: "🆔",
        prop: "id",
      },
      {
        name: "brand",
        prop: "brand",
        size: 200,
      },
      {
        name: "Title",
        prop: "title",
        size: 200,
      },
      {
        name: "Price",
        prop: "price",
        size: 200,
        filter: "number",
        columnType: "currency",
        columnTemplate: columnTypeRenderer,
      },
    ],
    [],
  );

  const additionalData = {
    infinityScroll: {
      chunkSize: 20,
      bufferSize: 100,
      preloadThreshold: 0.8,

      loadData: async (skip, limit, order, filter) => {
        setLoading(true);
        try {
          const url = `https://dummyapi.codesmash.in/api/products?&sortBy=id&limit=${limit}&skip=${skip}&q=${JSON.stringify(filter)}`;
          setQuery(url);
          console.log(filter)
          const response = await fetch(url);
          const { products, total } = await response.json();
          return {
            data: products,
            hasMore: skip + limit <= total,
            total,
          };
        } catch (e) {
          console.error(e);
        } finally {
          setLoading(false);
        }
      },
    },
  };

  return (
    <>
      {loading && <div>Loading...</div>}
      <div>query:{query}</div>
      <RevoGrid
        columns={columns}
        columnTypes={{ price: new NumberColumnType("$0,0.00") }}
        additionalData={useMemo(() => additionalData, [])}
        plugins={[InfinityScrollPlugin, AdvanceFilterPlugin]}
      />
    </>
  );
}

export default Grid;
