import { VikiTable } from "@components/Table/Table";
import { useEffect } from "react";
import { useTocChennaiData, useTocStoreActions } from "store/demandPlanning/toc.store";
import { getStockColor } from "util/helper/color.helper";
import { exportToStyledExcel } from "util/helper/excelDownload.helper";
import DownloadIcon from '@mui/icons-material/Download';
import { saveAs } from 'file-saver';
import ExcelJS from 'exceljs';
import { chennaiSalesReportColumns } from "Config/columns.config";

const TocChennai = () => {
  const { getTocDataForChennai } = useTocStoreActions();
  const tocChennai = useTocChennaiData();

 

  useEffect(() => {
    getTocDataForChennai();
  }, []);
 
  return (
    <div className="p-4 mt-0 flex flex-col gap-5">
      {/* <button
        onClick={handleDownload}
        className="flex ml-auto items-center gap-2 justify-center rounded-md p-2 w-[150px] text-blue-600 text-xs hover:bg-blue-100 transition shadow-md"
      >
        Download Excel <DownloadIcon fontSize="small" />
      </button> */}
      <VikiTable title="TOC for Chennai Plant" columns={chennaiSalesReportColumns} data={tocChennai} pageSize={6} />
    </div>
  );
};

export default TocChennai;
