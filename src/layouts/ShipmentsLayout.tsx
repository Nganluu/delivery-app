import React from "react";
import type { ReactNode } from "react";
import { MainLayout, SidebarLayout } from ".";
import { ShipmentsSidebar } from "../shared/components";

interface ShipmentsLayoutProps {
  children: ReactNode;
}

const ShipmentsLayout: React.FC<ShipmentsLayoutProps> = ({ children }) => {
  return (
    <MainLayout
      sidebarWidth={350}
      sidebar={
        <SidebarLayout
          title="Shipments"
      subtitle="Shipments list"
    >
      <ShipmentsSidebar />
    </SidebarLayout>
      }
    >
      {children}
    </MainLayout>
  );
};

export default ShipmentsLayout;
