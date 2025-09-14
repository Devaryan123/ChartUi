import React from "react";
import { MyBarchart } from "@/components/MyBarchart";
import { LargeChart } from "@/components/LargeChart";
import { HorBarchart } from "@/components/HorBarchart";

const page = () => {
  return (
    <div className="h-screen flex flex-1 flex-col gap-4">
      <div className="bg-primary-foreground p-4 rounded-lg m-2">
        <LargeChart></LargeChart>
      </div>
      <div className="flex flex-col md:flex-row gap-2">
        <div className="bg-primary-foreground p-4 rounded-lg w-90 md:w-150 mr-4 "><MyBarchart></MyBarchart></div>
        <div className="bg-primary-foreground p-4 rounded-lg w-90 md:w-150 mr-4"><HorBarchart></HorBarchart></div>
      </div>
    </div>
  );
};

export default page;
