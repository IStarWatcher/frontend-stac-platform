import { useStore } from "@/store";
import { resolveInitialProjection } from "@/utils/projection";
import { useEffect, useState } from "react";

export default function UrlBootstrap() {
  useState(() => {
    const params = new URLSearchParams(location.search);

    const collection = params.get("collection");
    if (collection) useStore.getState().setSelectedCollectionId(collection);

    const item = params.get("item");
    if (item) useStore.getState().setSelectedItemId(item);
    
    const projection = resolveInitialProjection();
    if (projection) useStore.getState().setProjection(projection);
    const viz = new URLSearchParams(location.search).get("viz");
    if (viz) useStore.getState().setVisualization(viz);
    return null;
  });

  const selectedCollectionId = useStore((s) => s.selectedCollectionId);
  const selectedItemId = useStore((s) => s.selectedItemId);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const currentCollection = params.get("collection");
    const currentItem = params.get("item");

    if (
      currentCollection === selectedCollectionId &&
      currentItem === selectedItemId
    ) {
      return;
    }

    const next = new URLSearchParams();
    if (selectedCollectionId) next.set("collection", selectedCollectionId);
    if (selectedItemId) next.set("item", selectedItemId);

    const search = next.toString() ? `?${next.toString()}` : location.pathname;

    if (selectedCollectionId !== currentCollection || selectedItemId !== currentItem) {
      history.pushState(null, "", search || location.pathname);
    }
  }, [selectedCollectionId, selectedItemId]);

  useEffect(() => {
    function handlePopState() {
      const params = new URLSearchParams(location.search);
      const collection = params.get("collection");
      const item = params.get("item");

      if (!collection) useStore.getState().setSelectedCollectionId(null)
      else useStore.getState().setSelectedCollectionId(collection);
      if (!item) useStore.getState().setSelectedItemId(null);
      else useStore.getState().setSelectedItemId(item);
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  return null;
}
/* 
export default function UrlBootstrap() {
  // Читаем начальное состояние из URL один раз при монтировании
  useState(() => {
    const params = new URLSearchParams(location.search);

    const collection = params.get("collection");
    if (collection) useStore.getState().setSelectedCollectionId(collection);

    const item = params.get("item");
    if (item) useStore.getState().setSelectedItemId(item);

    const projection = resolveInitialProjection();
    if (projection) useStore.getState().setProjection(projection);

    const viz = params.get("viz");
    if (viz) useStore.getState().setVisualization(viz);

    return null;
  });

  const selectedCollectionId = useStore((s) => s.selectedCollectionId);
  const selectedItemId = useStore((s) => s.selectedItemId);

  // Обновляем URL при изменении навигации в сторе
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const currentCollection = params.get("collection");
    const currentItem = params.get("item");

    if (
      currentCollection === selectedCollectionId &&
      currentItem === selectedItemId
    ) {
      return;
    }

    const next = new URLSearchParams();
    if (selectedCollectionId) next.set("collection", selectedCollectionId);
    if (selectedItemId) next.set("item", selectedItemId);

    const search = next.toString() ? `?${next.toString()}` : location.pathname;

    if (selectedCollectionId !== currentCollection || selectedItemId !== currentItem) {
      history.pushState(null, "", search || location.pathname);
    }
  }, [selectedCollectionId, selectedItemId]);

  // Обрабатываем кнопку "назад/вперёд" в браузере
  useEffect(() => {
    function handlePopState() {
      const params = new URLSearchParams(location.search);
      const collection = params.get("collection");
      const item = params.get("item");

      useStore.getState().setSelectedCollectionId(collection);
      if (item) useStore.getState().setSelectedItemId(item);
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  return null;
}
*/