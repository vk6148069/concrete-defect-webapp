import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export async function generateAllPDF() {
  const pdf = new jsPDF("p", "mm", "a4");
  const cells = document.querySelectorAll(".cell");

  for (let i = 0; i < cells.length; i++) {
    const canvas = await html2canvas(cells[i]);
    const img = canvas.toDataURL("image/png");

    if (i !== 0) pdf.addPage();
    pdf.addImage(img, "PNG", 10, 10, 190, 0);
  }

  pdf.save("Concrete_Defect_Report.pdf");
}
