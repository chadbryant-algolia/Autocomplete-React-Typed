import React from "react";
import { algoliasearch } from "algoliasearch";
import { getAlgoliaResults } from "@algolia/autocomplete-js";
import { Autocomplete, MyItem } from "./Autocomplete.tsx";

const searchClient = algoliasearch("latency", "6be0576ff61c053d5f9a3225e2a90f76");

export function App() {
  return (
    <Autocomplete<MyItem>
      placeholder="Search for products"
      openOnFocus
      getSources={({ query }) => [
        {
          sourceId: "Best Buy",
          getItems() {
            return getAlgoliaResults<MyItem>({
              searchClient,
              queries: [
                {
                  indexName: "instant_search",
                  query,
                  params: { hitsPerPage: 5 },
                },
              ],
            });
          },
          templates: {
            item({ item, components }) {
              return (
                <div>
                  <components.Highlight hit={item} attribute="name" />
                </div>
              );
            },
          },
        },
      ]}
    />
  );
}

export default App;
