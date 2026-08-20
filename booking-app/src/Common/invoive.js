import jsPDF from "jspdf";
import { getInvoice, sendMail } from "../apis/apis";
import autoTable from "jspdf-autotable";


export const handleDownloadInvoice = async (id, download = true, sendEmail = false) => {
    try {
        const response = await getInvoice(id);
        const invoice = response.invoice;

        const doc = new jsPDF();

        /* ==========================
                HEADER
        ========================== */

        doc.setFillColor(25, 118, 210);
        doc.rect(0, 0, 210, 32, "F");

        doc.setTextColor(255, 255, 255);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(24);
        doc.text("StayNest", 15, 18);

        doc.setFontSize(12);
        doc.text("HOTEL BOOKING INVOICE", 15, 27);

        doc.setTextColor(0, 0, 0);
        
        /* ==========================
            Invoice Information
        ========================== */

        const invoiceNo = `INV-${invoice.bookingId
            .slice(-6)
            .toUpperCase()}`;

        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);

        doc.text(`Invoice No : ${invoiceNo}`, 15, 45);
        doc.text(`Booking ID : ${invoice.bookingId}`, 15, 53);
        doc.text(`Payment ID : ${invoice.paymentId}`, 15, 61);

        doc.text(
            `Invoice Date : ${new Date().toLocaleDateString()}`,
            125,
            45
        );

        doc.text(
            `Payment Date : ${new Date(invoice.paidAt).toLocaleDateString()}`,
            125,
            53
        );

        /* ==========================
            Customer Information
        ========================== */

        doc.setFillColor(235, 235, 235);
        doc.rect(15, 72, 180, 9, "F");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        doc.text("Customer Information", 20, 78);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(11);

        doc.text(`Name : ${invoice.customerName}`, 20, 90);
        doc.text(`Email : ${invoice.customerEmail}`, 20, 98);

        /* ==========================
            Hotel Information
        ========================== */

        doc.setFillColor(235, 235, 235);
        doc.rect(15, 108, 180, 9, "F");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        doc.text("Hotel Information", 20, 114);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(11);

        doc.text(`Hotel : ${invoice.hotelName}`, 20, 126);
        doc.text(
            `Location : ${invoice.hotelAddress}, ${invoice.hotelCity}`,
            20,
            134
        );

        /* ==========================
            Stay Details
        ========================== */

        doc.setFillColor(235, 235, 235);
        doc.rect(15, 144, 180, 9, "F");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        doc.text("Stay Details", 20, 150);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(11);

        doc.text(
            `Check In : ${new Date(invoice.checkIn).toLocaleDateString()}`,
            20,
            162
        );

        doc.text(
            `Check Out : ${new Date(invoice.checkOut).toLocaleDateString()}`,
            20,
            170
        );

        doc.text(`Guests : ${invoice.guests}`, 120, 162);
        doc.text(`Nights : ${invoice.nights}`, 120, 170);

        /* ==========================
            Price Table
        ========================== */

        autoTable(doc, {
            startY: 182,

            head: [["Description", "Value"]],

            body: [
                ["Price / Night", `Rs. ${invoice.pricePerNight}`],
                ["Guests", invoice.guests],
                ["Nights", invoice.nights],
                ["Total Amount", `Rs. ${invoice.totalAmount}`],
            ],

            theme: "grid",

            headStyles: {
                fillColor: [25, 118, 210],
                textColor: 255,
                halign: "center",
                fontStyle: "bold",
            },

            bodyStyles: {
                fontSize: 11,
                cellPadding: 4,
            },

            alternateRowStyles: {
                fillColor: [245, 245, 245],
            },

            columnStyles: {
                0: { cellWidth: 110 },
                1: { halign: "center" },
            },
        });

        /* ==========================
            Payment Summary
        ========================== */

        const finalY = doc.lastAutoTable.finalY + 15;

        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        doc.text("Payment Summary", 15, finalY);

        doc.setFontSize(11);

        doc.text("Payment Status :", 20, finalY + 12);
        doc.text("Booking Status :", 20, finalY + 24);

        doc.setFont("helvetica", "normal");

        doc.text(invoice.paymentStatus, 70, finalY + 12);
        doc.text(invoice.bookingStatus, 70, finalY + 24);

        /* ==========================
            Grand Total Box
        ========================== */

        doc.setFillColor(230, 247, 230);

        doc.roundedRect(
            120,
            finalY + 2,
            70,
            28,
            3,
            3,
            "F"
        );

        doc.setFont("helvetica", "bold");
        doc.setFontSize(12);
        doc.text("Grand Total", 130, finalY + 13);

        doc.setFontSize(16);
        doc.text(`Rs. ${invoice.totalAmount}`, 130, finalY + 24);

        /* ==========================
            Footer
        ========================== */

        const footerY = finalY + 42;

        doc.setDrawColor(180);
        doc.line(15, footerY, 195, footerY);

        doc.setFont("helvetica", "italic");
        doc.setFontSize(11);
        doc.text("Thank you for choosing StayNest!", 60, footerY + 10);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);

        doc.text(
            "This is a computer-generated invoice and does not require a signature.",
            25,
            footerY + 18
        );

        /* ==========================
            Save PDF
        ========================== */

        const pdfBlob = doc.output("blob");

        if (sendEmail) {

            const formData = new FormData();

            formData.append(
                "invoice",
                pdfBlob,
                `StayNest-Invoice-${invoiceNo}.pdf`
            );

            formData.append("bookingId", invoice.bookingId);

            await sendMail(formData);
        }

        if (download) {
            doc.save(`StayNest-Invoice-${invoiceNo}.pdf`);
        }

        return pdfBlob;
    } catch (error) {
        console.log(error);
    }
};