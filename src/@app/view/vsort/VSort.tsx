import {
  children,
  Component,
  createEffect,
  onBrowser,
} from '@config/solidjs';
import { createVSort, VSortEndDetail } from './vsort.plugin';

export const VSort: Component<{
  items: any[];
  setItems: (list: any[], orderMap: number[]) => void;
  name: string;
  class?: string;
}> = (props) => {
  let container!: HTMLDivElement;
  let sorter: { refresh(): void; destroy(): void };

  const resolved = children(() => props.children);

  const reorder = (from: number, to: number) => {
    const newList = [...props.items];
    const [moved] = newList.splice(from, 1);
    newList.splice(to, 0, moved);

    const orderMap: number[] = Array.from(
      { length: props.items.length },
      (_, i) => i
    );
    if (to > from) {
      for (let i = from + 1; i <= to; i++) orderMap[i] = i - 1;
    } else if (to < from) {
      for (let i = from - 1; i >= to; i--) orderMap[i] = i + 1;
    }
    orderMap[from] = to;

    props.setItems(newList, orderMap);
    queueMicrotask(() => sorter.refresh());
  };

  onBrowser(() => {
    sorter = createVSort(props.name, container);

    const onEnd = (e: Event) => {
      const { from, to } = (e as CustomEvent<VSortEndDetail>).detail;
      reorder(from, to);
    };

    container.addEventListener(`vsort:end`, onEnd);

    return () => {
      container.removeEventListener(`vsort:end`, onEnd);
      sorter.destroy();
    };
  });

  createEffect(resolved, () => queueMicrotask(() => sorter?.refresh()));

  return (
    <div ref={container} class={props.class}>
      {resolved()}
    </div>
  );
};
