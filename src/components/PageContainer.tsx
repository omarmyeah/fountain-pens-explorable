import type { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode | ReactNode[];
}

export default function PageContainer({ children }: PageContainerProps) {
  //overflow-x-hidden
  return <div className="pl-5 py-10 flex flex-col gap-14 items-center">{children}</div>;
}
