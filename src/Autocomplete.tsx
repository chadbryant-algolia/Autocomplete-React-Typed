// Autocomplete.tsx
import React, {
    useRef,
    useEffect,
    createElement,
    Fragment,
  } from "react";
  import { createRoot, Root } from "react-dom/client";
  
  import {
    autocomplete,
    AutocompleteOptions,
    AutocompleteState,
    BaseItem,
  } from "@algolia/autocomplete-js";

  import "@algolia/autocomplete-theme-classic";
  
  export type MyItem = {
    objectID: string;
    name: string;
    // ... other fields you expect
  };
  
  type Props = Partial<AutocompleteOptions<MyItem>> & {
    // any extra props you want to accept
  };
  
  export function Autocomplete<TItem extends BaseItem = BaseItem>(
    props: Partial<AutocompleteOptions<TItem>>
  ) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const panelRootRef = useRef<Root | null>(null);
    const rootRef = useRef<HTMLElement | null>(null);
  
    useEffect(() => {
      if (!containerRef.current) {
        return;
      }
  
      const inst = autocomplete<TItem>({
        ...(props as AutocompleteOptions<TItem>),
        container: containerRef.current,
        classNames: {
          submitButton: "my-autocomplete-submit"
        },
        // For React 18 integration:
        renderer: { createElement, Fragment, render: () => {} },
        render({ children }, root) {
          if (!panelRootRef.current || rootRef.current !== root) {
            rootRef.current = root;
            panelRootRef.current?.unmount();
            panelRootRef.current = createRoot(root);
          }
          panelRootRef.current.render(children);
        },
      });
  
      return () => {
        inst.destroy();
        panelRootRef.current?.unmount();
      };
    }, [props]);
  
    return <div ref={containerRef} />;
  }
  