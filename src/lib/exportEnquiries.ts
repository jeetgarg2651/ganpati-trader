import type { EnquiryData } from "@/components/admin/EnquiriesTable";

const headers = [
  "Sr. No.",
  "Date",
  "Buyer Name",
  "Company",
  "Phone Number",
  "Email",
  "Product",
  "Quantity (MT)",
  "Location",
  "Enquiry Type",
  "Status",
  "Requirements",
];

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
  });
}

function getFileName(extension: string) {
  const date = new Date().toISOString().slice(0, 10);

  return `Ganpati_Trader_Enquiries_${date}.${extension}`;
}

function getRows(enquiries: EnquiryData[]) {
  return enquiries.map((item, index) => [
    index + 1,
    formatDate(item.createdAt),
    item.name,
    item.company,
    item.phone,
    item.email || "",
    item.product,
    item.quantity,
    item.location,
    item.type,
    item.status,
    item.requirements || "",
  ]);
}

function downloadFile(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;

  document.body.appendChild(link);

  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Excel Export

export async function exportToExcel(
  enquiries: EnquiryData[]
) {
  const ExcelJS = await import("exceljs");

  const workbook = new ExcelJS.Workbook();

  workbook.creator = "Ganpati Trader";
  workbook.created = new Date();

  const worksheet = workbook.addWorksheet(
    "Business Enquiries"
  );

  worksheet.mergeCells("A1:L1");

  const title = worksheet.getCell("A1");

  title.value = "GANPATI TRADER - BUSINESS ENQUIRIES";

  title.font = {
    bold: true,
    size: 18,
    color: { argb: "FFFFFFFF" },
  };

  title.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF143D2B" },
  };

  title.alignment = {
    horizontal: "center",
    vertical: "middle",
  };

  worksheet.getRow(1).height = 35;

  worksheet.addRow([]);

  const headerRow = worksheet.addRow(headers);

  headerRow.height = 26;

  headerRow.eachCell((cell) => {
    cell.font = {
      bold: true,
      color: { argb: "FFFFFFFF" },
    };

    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF24573E" },
    };

    cell.alignment = {
      vertical: "middle",
      horizontal: "center",
    };
  });

  getRows(enquiries).forEach((row, index) => {
    const dataRow = worksheet.addRow(row);

    dataRow.height = 24;

    dataRow.eachCell({ includeEmpty: true }, (cell) => {
      cell.alignment = {
        vertical: "middle",
        wrapText: true,
      };

      if (index % 2 === 0) {
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "FFF0F5F1" },
        };
      }

      cell.border = {
        bottom: {
          style: "thin",
          color: { argb: "FFE2E8E3" },
        },
      };
    });
  });

  const widths = [
    10, 16, 24, 30, 22, 32,
    18, 18, 28, 18, 18, 55,
  ];

  widths.forEach((width, index) => {
    worksheet.getColumn(index + 1).width = width;
  });

  worksheet.getColumn(5).numFmt = "@";
  worksheet.getColumn(8).numFmt = "#,##0.00";

  worksheet.views = [
    {
      state: "frozen",
      ySplit: 3,
    },
  ];

  worksheet.autoFilter = {
    from: "A3",
    to: "L3",
  };

  const buffer = await workbook.xlsx.writeBuffer();

  const bytes = new Uint8Array(buffer);

  const blob = new Blob([bytes], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  downloadFile(blob, getFileName("xlsx"));
}

// Protect CSV against formula injection

function escapeCSV(value: unknown) {
  let text = String(value ?? "");

  if (
    typeof value === "string" &&
    /^(?:\s*[=+\-@＝＋－＠]|[\t\r\n])/.test(text)
  ) {
    text = "'" + text;
  }

  return `"${text.replace(/"/g, '""')}"`;
}

// CSV Export

export function exportToCSV(
  enquiries: EnquiryData[]
) {
  const rows = [
    headers,
    ...getRows(enquiries),
  ];

  const csv = rows
    .map((row) => row.map(escapeCSV).join(","))
    .join("\r\n");

  const blob = new Blob(["\uFEFF", csv], {
    type: "text/csv;charset=utf-8;",
  });

  downloadFile(blob, getFileName("csv"));
}
