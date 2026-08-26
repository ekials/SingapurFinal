import jsPDF from 'jspdf';
//import 'jspdf-autotable';
import autoTable from 'jspdf-autotable';
interface ComprobanteData {

  id_comprobante: number;
  tipo_comprobante: 'boleta' | 'factura';
  fecha_emision: string;
  monto_total: number;
  
 
  cliente: {
    tipo: 'persona' | 'empresa';
    nombre?: string;
    apellido_paterno?: string;
    apellido_materno?: string;
    razon_social?: string;
    dni?: string;
    ruc?: string;
    direccion?: string;
    telefono?: string;
    email?: string;
  };
  

  empleado: {
    nombre: string;
    apellido_paterno: string;
    apellido_materno?: string;
    cargo?: string;
  };
  

  orden: {
    id_orden: number;
    fecha_hora: string;
    numero_mesa: number;
  };
  
 
  detalles: Array<{
    nombre_producto: string;
    cantidad: number;
    precio_unitario: number;
    sub_total: number;
  }>;
  

  pago: {
    tipo_pago: string;
    fecha_pago: string;
  };
}

export const generarComprobantePDF = (data: ComprobanteData) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;
  let yPos = 20;


  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('RESTAURANTE LA BUENA MESA', pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 7;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('RUC: 20123456789', pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 5;
  doc.text('Av. Los Restaurantes 123, San Isidro, Lima', pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 5;
  doc.text('Tel: (01) 234-5678 | Email: contacto@labuenamesa.pe', pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 10;
  
 
  doc.setFillColor(data.tipo_comprobante === 'factura' ? 220 : 240, data.tipo_comprobante === 'factura' ? 240 : 220, 220);
  doc.rect(14, yPos, pageWidth - 28, 12, 'F');
  
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text(
    data.tipo_comprobante.toUpperCase(),
    pageWidth / 2,
    yPos + 8,
    { align: 'center' }
  );
  
  yPos += 15;
  

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  
  const infoCol1X = 14;
  const infoCol2X = pageWidth / 2 + 5;
  
  doc.setFont('helvetica', 'bold');
  doc.text(`N° Comprobante:`, infoCol1X, yPos);
  doc.setFont('helvetica', 'normal');
  doc.text(`${String(data.id_comprobante).padStart(8, '0')}`, infoCol1X + 35, yPos);
  
  doc.setFont('helvetica', 'bold');
  doc.text(`Fecha Emisión:`, infoCol2X, yPos);
  doc.setFont('helvetica', 'normal');
  doc.text(new Date(data.fecha_emision).toLocaleDateString('es-PE'), infoCol2X + 30, yPos);
  
  yPos += 6;
  
  doc.setFont('helvetica', 'bold');
  doc.text(`N° Orden:`, infoCol1X, yPos);
  doc.setFont('helvetica', 'normal');
  doc.text(`${data.orden.id_orden}`, infoCol1X + 35, yPos);
  
  doc.setFont('helvetica', 'bold');
  doc.text(`Mesa N°:`, infoCol2X, yPos);
  doc.setFont('helvetica', 'normal');
  doc.text(`${data.orden.numero_mesa}`, infoCol2X + 30, yPos);
  
  yPos += 10;
  

  doc.setFillColor(240, 240, 240);
  doc.rect(14, yPos, pageWidth - 28, 7, 'F');
  doc.setFont('helvetica', 'bold');
  doc.text('DATOS DEL CLIENTE', 16, yPos + 5);
  
  yPos += 10;
  doc.setFont('helvetica', 'normal');
  
  if (data.cliente.tipo === 'persona') {
    const nombreCompleto = `${data.cliente.nombre || ''} ${data.cliente.apellido_paterno || ''} ${data.cliente.apellido_materno || ''}`.trim();
    doc.text(`Nombre: ${nombreCompleto}`, infoCol1X, yPos);
    if (data.cliente.dni) {
      doc.text(`DNI: ${data.cliente.dni}`, infoCol2X, yPos);
    }
  } else {
    doc.text(`Razón Social: ${data.cliente.razon_social || 'N/A'}`, infoCol1X, yPos);
    if (data.cliente.ruc) {
      doc.text(`RUC: ${data.cliente.ruc}`, infoCol2X, yPos);
    }
  }
  
  yPos += 6;
  
  if (data.cliente.direccion) {
    doc.text(`Dirección: ${data.cliente.direccion}`, infoCol1X, yPos);
    yPos += 6;
  }
  
  if (data.cliente.telefono || data.cliente.email) {
    if (data.cliente.telefono) {
      doc.text(`Teléfono: ${data.cliente.telefono}`, infoCol1X, yPos);
    }
    if (data.cliente.email) {
      doc.text(`Email: ${data.cliente.email}`, infoCol2X, yPos);
    }
    yPos += 6;
  }
  
  yPos += 5;
  

  doc.setFillColor(240, 240, 240);
  doc.rect(14, yPos, pageWidth - 28, 7, 'F');
  doc.setFont('helvetica', 'bold');
  doc.text('ATENDIDO POR', 16, yPos + 5);
  
  yPos += 10;
  doc.setFont('helvetica', 'normal');
  
  const nombreEmpleado = `${data.empleado.nombre} ${data.empleado.apellido_paterno} ${data.empleado.apellido_materno || ''}`.trim();
  doc.text(`Empleado: ${nombreEmpleado}`, infoCol1X, yPos);
  if (data.empleado.cargo) {
    doc.text(`Cargo: ${data.empleado.cargo}`, infoCol2X, yPos);
  }
  
  yPos += 10;
  

  doc.setFillColor(240, 240, 240);
  doc.rect(14, yPos, pageWidth - 28, 7, 'F');
  doc.setFont('helvetica', 'bold');
  doc.text('DETALLE DE PRODUCTOS', 16, yPos + 5);
  
  yPos += 10;
  
 
  const tableData = data.detalles.map(detalle => [
    detalle.nombre_producto,
    detalle.cantidad.toString(),
    `S/ ${detalle.precio_unitario.toFixed(2)}`,
    `S/ ${detalle.sub_total.toFixed(2)}`
  ]);
  


autoTable(doc, {  
startY: yPos,
    head: [['Producto', 'Cant.', 'P. Unit.', 'Subtotal']],
    body: tableData,
    theme: 'grid',
    headStyles: {
      fillColor: [100, 100, 100],
      textColor: 255,
      fontStyle: 'bold',
      halign: 'center'
    },
    columnStyles: {
      0: { cellWidth: 90 },
      1: { halign: 'center', cellWidth: 25 },
      2: { halign: 'right', cellWidth: 30 },
      3: { halign: 'right', cellWidth: 35 }
    },
    styles: {
      fontSize: 9,
      cellPadding: 3
    }
  });
  
  yPos = (doc as any).lastAutoTable.finalY + 10;
  
  const totalesX = pageWidth - 60;
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);

  doc.setDrawColor(200, 200, 200);
  doc.line(totalesX - 10, yPos, pageWidth - 14, yPos);
  yPos += 7;
  
  doc.text('TOTAL:', totalesX, yPos);
  doc.text(`S/ ${data.monto_total.toFixed(2)}`, pageWidth - 16, yPos, { align: 'right' });
  
  yPos += 10;
  

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`Método de pago: ${data.pago.tipo_pago.toUpperCase()}`, 14, yPos);
  doc.text(`Fecha de pago: ${new Date(data.pago.fecha_pago).toLocaleString('es-PE')}`, 14, yPos + 5);
  
  yPos += 15;
  

  doc.setFontSize(8);
  doc.setFont('helvetica', 'italic');
  doc.text('Gracias por su preferencia', pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 5;
  doc.text('¡Vuelva pronto!', pageWidth / 2, yPos, { align: 'center' });
  
 
  yPos += 10;
  doc.setFontSize(7);
  doc.setFont('helvetica', 'normal');
  doc.text(
    `Documento generado electrónicamente el ${new Date().toLocaleString('es-PE')}`,
    pageWidth / 2,
    yPos,
    { align: 'center' }
  );
  

  const nombreArchivo = `${data.tipo_comprobante}_${String(data.id_comprobante).padStart(8, '0')}.pdf`;
  doc.save(nombreArchivo);
};