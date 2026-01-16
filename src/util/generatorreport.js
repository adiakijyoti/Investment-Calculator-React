import jsPDF from "jspdf";
import { calculateInvestmentResults, formatter } from "./investment.js";

export function generatepdf(data) {
  const doc = new jsPDF();

  const resultData = calculateInvestmentResults(data);
  const initialInvestment = data.initialInvestment;
  //Title
  doc.setFontSize(20);
  doc.setFont(undefined, "bold");
  doc.text("Investment Calculator Report", 105, 20, { align: "center" });
  //Date
  doc.setFontSize(12);
  doc.setFont(undefined, "normal");
  doc.text(`Generated on : ${new Date().toLocaleDateString()}`, 105, 30, {
    align: "center",
  });

  //Investment Summary
  doc.setFontSize(16);
  doc.setFont(undefined, "bold");
  doc.text("Investment Summary", 20, 50);

  doc.setFontSize(12);
  doc.setFont(undefined, "normal");
  doc.text(
    `Initial Investment: ${formatter.format(data.initialInvestment)}`,
    20,
    65
  );
  doc.text(
    `Annual Investment: ${formatter.format(data.annualInvestment)}`,
    20,
    75
  );
  doc.text(`Ecpected Return: ${data.expectedReturn}`, 20, 85);
  doc.text(`Duration: ${data.duration} years`, 20, 95);

  const finalValue = resultData[resultData.length - 1].valueEndOfYear;
  const totalInterest =
    finalValue -
    (data.initialInvestment + data.annualInvestment * data.duration);

  doc.text(`Final Investment Value: ${formatter.format(finalValue)}`, 20, 105);
  doc.text(
    `Total Investment Earned: ${formatter.format(totalInterest)}`,
    20,
    115
  );

  // Table Header
  let yoffset = 135;
  doc.setFontSize(14);
  doc.setFont(undefined, "bold");
  doc.text("Year-by-Year Breakdown", 20, yoffset);

  yoffset += 15;
  doc.setFontSize(10);
  doc.setFont(undefined, "bold");

  // Table Headers

  doc.text("Year", 20, yoffset);
  doc.text("Investment Value", 60, yoffset);
  doc.text("Interest (Year)", 110, yoffset);
  doc.text("Total Interest", 150, yoffset);
  doc.text("Invested Capital", 190, yoffset);

  // Draw line under headers
  doc.line(20, yoffset + 2, 200, yoffset + 2);

  yoffset += 10;
  doc.setFont(undefined, "normal");

  // Table Data
  resultData.forEach((yearData, index) => {
    // check if we need a new page.
    if (yoffset > 270) {
      doc.addPage();
      yoffset = 20;

      //Repeat headers on new page
      doc.setFontSize(10);
      doc.setFont(undefined, "bold");
      doc.text("Year", 20, yoffset);
      doc.text("Investment Value ", 60, yoffset);
      doc.text("Interest (Year)", 110, yoffset);
      doc.text("Invested Capital", 190, yoffset);
      doc.line(20, yoffset + 2, 200, yoffset + 2);
      yoffset += 10;
      doc.setFont(undefined, "normal");
    }

    const totalInterest =
      yearData.valueEndOfYear -
      yearData.annualInvestment * yearData.year -
      initialInvestment;

    const totalAmountInvested = yearData.valueEndOfYear - totalInterest;

    doc.text(yearData.year.toString(), 20, yoffset);
    doc.text(formatter.format(yearData.valueEndOfYear), 60, yoffset);
    doc.text(formatter.format(yearData.interest), 110, yoffset);
    doc.text(formatter.format(totalInterest), 150, yoffset);
    doc.text(formatter.format(totalAmountInvested), 190, yoffset);

    yoffset += 8;
  });

  //save the PDF
  doc.save(`investment-report-${new Date().toISOString().split("T")[0]}.pdf`);
}
