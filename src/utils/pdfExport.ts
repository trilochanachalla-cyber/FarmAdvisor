import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { CropRecommendation } from '@/types/cropRecommendation';

interface ExportData {
  recommendations: CropRecommendation[];
  weatherData?: {
    avgTemp: number;
    avgHumidity: number;
    annualRainfall: number;
  };
  selectedCrop?: string | null;
  formData?: {
    state: string;
    district: string;
    area: number;
  };
}

export const exportToPDF = async (data: ExportData) => {
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  let yPosition = 20;

  // Title
  pdf.setFontSize(20);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Crop Recommendation Report', pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 15;

  // Date
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  const date = new Date().toLocaleDateString('en-IN', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  pdf.text(`Generated on: ${date}`, pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 15;

  // Farm Details
  if (data.formData) {
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Farm Details', 15, yPosition);
    yPosition += 8;
    
    pdf.setFontSize(11);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`State: ${data.formData.state}`, 15, yPosition);
    yPosition += 6;
    pdf.text(`District: ${data.formData.district}`, 15, yPosition);
    yPosition += 6;
    pdf.text(`Area: ${data.formData.area} hectares`, 15, yPosition);
    yPosition += 12;
  }

  // Weather Data
  if (data.weatherData) {
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Weather Conditions', 15, yPosition);
    yPosition += 8;
    
    pdf.setFontSize(11);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Average Temperature: ${data.weatherData.avgTemp}°C`, 15, yPosition);
    yPosition += 6;
    pdf.text(`Average Humidity: ${data.weatherData.avgHumidity}%`, 15, yPosition);
    yPosition += 6;
    pdf.text(`Annual Rainfall: ${data.weatherData.annualRainfall} mm`, 15, yPosition);
    yPosition += 12;
  }

  // Crop Recommendations
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Crop Recommendations', 15, yPosition);
  yPosition += 10;

  // Table Header
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'bold');
  const colWidths = [40, 25, 25, 40, 40];
  const headers = ['Crop', 'Yield (tons)', 'EcoFit', 'Cost (₹)', 'Profit (₹)'];
  let xPos = 15;
  
  headers.forEach((header, i) => {
    pdf.text(header, xPos, yPosition);
    xPos += colWidths[i];
  });
  yPosition += 2;
  
  // Draw line under header
  pdf.line(15, yPosition, pageWidth - 15, yPosition);
  yPosition += 6;

  // Table Data
  pdf.setFont('helvetica', 'normal');
  data.recommendations.forEach((rec, index) => {
    if (yPosition > pageHeight - 20) {
      pdf.addPage();
      yPosition = 20;
    }

    xPos = 15;
    const formatCurrency = (val: number) => `₹${Math.round(val).toLocaleString('en-IN')}`;
    const ecoFit = rec.ecoFitScore !== undefined && rec.ecoFitScore > 0 
      ? `${rec.ecoFitScore}%` 
      : 'N/A';

    pdf.text(rec.crop, xPos, yPosition);
    xPos += colWidths[0];
    pdf.text(rec.totalYield.toFixed(2), xPos, yPosition);
    xPos += colWidths[1];
    pdf.text(ecoFit, xPos, yPosition);
    xPos += colWidths[2];
    pdf.text(formatCurrency(rec.totalCost), xPos, yPosition);
    xPos += colWidths[3];
    pdf.text(formatCurrency(rec.profit), xPos, yPosition);
    
    yPosition += 7;
  });

  yPosition += 5;

  // Add new page for visual analysis
  pdf.addPage();
  yPosition = 20;

  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Visual Analysis', pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 10;

  // Capture the visual analysis chart
  const chartElement = document.querySelector('[data-chart="visual-analysis"]');
  if (chartElement) {
    try {
      const canvas = await html2canvas(chartElement as HTMLElement, {
        scale: 2,
        backgroundColor: '#ffffff',
        logging: false,
      });
      
      const imgData = canvas.toDataURL('image/png');
      const imgWidth = pageWidth - 30;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 15, yPosition, imgWidth, imgHeight);
    } catch (error) {
      console.error('Error capturing chart:', error);
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      pdf.text('Chart could not be captured', 15, yPosition);
    }
  }

  // Summary Statistics on new page
  pdf.addPage();
  yPosition = 20;

  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Summary Statistics', 15, yPosition);
  yPosition += 10;

  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'normal');

  const totalProfitSum = data.recommendations.reduce((sum, rec) => sum + rec.profit, 0);
  const avgProfit = totalProfitSum / data.recommendations.length;
  const maxProfit = Math.max(...data.recommendations.map(rec => rec.profit));
  const maxProfitCrop = data.recommendations.find(rec => rec.profit === maxProfit)?.crop;

  pdf.text(`Total Crops Analyzed: ${data.recommendations.length}`, 15, yPosition);
  yPosition += 7;
  pdf.text(`Average Profit: ₹${Math.round(avgProfit).toLocaleString('en-IN')}`, 15, yPosition);
  yPosition += 7;
  pdf.text(`Highest Profit: ₹${Math.round(maxProfit).toLocaleString('en-IN')} (${maxProfitCrop})`, 15, yPosition);
  yPosition += 12;

  // Top 3 Recommendations
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Top 3 Recommended Crops', 15, yPosition);
  yPosition += 10;

  const topThree = [...data.recommendations]
    .sort((a, b) => b.profit - a.profit)
    .slice(0, 3);

  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'normal');

  topThree.forEach((rec, index) => {
    pdf.setFont('helvetica', 'bold');
    pdf.text(`${index + 1}. ${rec.crop}`, 15, yPosition);
    yPosition += 6;
    
    pdf.setFont('helvetica', 'normal');
    pdf.text(`   Yield: ${rec.totalYield.toFixed(2)} tons`, 15, yPosition);
    yPosition += 5;
    pdf.text(`   Profit: ₹${Math.round(rec.profit).toLocaleString('en-IN')}`, 15, yPosition);
    yPosition += 5;
    if (rec.ecoFitScore !== undefined && rec.ecoFitScore > 0) {
      pdf.text(`   EcoFit Score: ${rec.ecoFitScore}%`, 15, yPosition);
      yPosition += 5;
    }
    yPosition += 5;
  });

  // Footer
  const totalPages = pdf.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    pdf.setPage(i);
    pdf.setFontSize(8);
    pdf.setFont('helvetica', 'normal');
    pdf.text(
      `Page ${i} of ${totalPages}`,
      pageWidth / 2,
      pageHeight - 10,
      { align: 'center' }
    );
    pdf.text(
      'Generated by Crop Advisor System',
      pageWidth / 2,
      pageHeight - 5,
      { align: 'center' }
    );
  }

  // Save the PDF
  const fileName = `Crop_Recommendation_Report_${new Date().toISOString().split('T')[0]}.pdf`;
  pdf.save(fileName);
};
