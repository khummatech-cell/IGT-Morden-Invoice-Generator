
import React, { useState, useMemo, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Invoice, InvoiceItem, InvoiceStatus, AppSettings } from '../types';
import { LogoIcon } from '../constants';

interface Props {
  onSave: (invoice: Invoice) => void;
  invoices?: Invoice[];
  settings: AppSettings;
  addLog: (action: string, invoiceId?: string, details?: string) => void;
}

const InvoiceForm: React.FC<Props> = ({ onSave, invoices = [], settings, addLog }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const existingInvoice = useMemo(() => invoices.find(inv => inv.id === id), [id, invoices]);
  const currency = settings.currency || '$';

  const [isEditing, setIsEditing] = useState(!id); 
  const [isSending, setIsSending] = useState(false);
  const [showSendModal, setShowSendModal] = useState(false);

  const [formData, setFormData] = useState<Omit<Invoice, 'total'>>({
    id: existingInvoice?.id || Math.random().toString(36).substr(2, 9),
    invoiceNumber: existingInvoice?.invoiceNumber || `INV-${Date.now().toString().slice(-4)}`,
    clientName: existingInvoice?.clientName || '',
    clientEmail: existingInvoice?.clientEmail || '',
    clientCcEmail: existingInvoice?.clientCcEmail || '',
    clientAddress: existingInvoice?.clientAddress || '',
    date: existingInvoice?.date || new Date().toISOString().split('T')[0],
    dueDate: existingInvoice?.dueDate || '',
    items: existingInvoice?.items || [{ id: '1', description: '', quantity: 1, unitPrice: 0 }],
    status: existingInvoice?.status || InvoiceStatus.DRAFT,
    logoUrl: existingInvoice?.logoUrl || settings.globalLogo || '',
    notes: existingInvoice?.notes || '',
    taxRate: existingInvoice?.taxRate || 10,
    lastModifiedBy: existingInvoice?.lastModifiedBy || '',
    createdAt: existingInvoice?.createdAt || Date.now()
  });

  const subtotal = useMemo(() => 
    formData.items.reduce((acc, item) => acc + (item.quantity * item.unitPrice), 0)
  , [formData.items]);

  const tax = (subtotal * formData.taxRate) / 100;
  const total = subtotal + tax;

  const handleManualSave = () => {
    onSave({ ...formData, total });
    setIsEditing(false);
    if (!id) navigate('/invoices');
  };

  const handleExport = () => {
    window.print();
    addLog('Exported Invoice', formData.id, `Invoice #${formData.invoiceNumber} was exported/printed`);
  };

  const handleSendEmail = () => {
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setShowSendModal(false);
      addLog('Emailed Invoice', formData.id, `Invoice #${formData.invoiceNumber} sent to ${formData.clientEmail}`);
      alert('Invoice successfully sent to client!');
    }, 1500);
  };

  const handleStatusChange = (newStatus: InvoiceStatus) => {
    setFormData(prev => ({ ...prev, status: newStatus }));
    if (!isEditing) {
       onSave({ ...formData, status: newStatus, total });
       addLog('Status Manual Allocation', formData.id, `Manually allocated status of #${formData.invoiceNumber} to ${newStatus}`);
    }
  };

  const updateItem = (itemId: string, field: keyof InvoiceItem, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map(i => i.id === itemId ? { ...i, [field]: value } : i)
    }));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between bg-white p-6 rounded-2xl border border-gray-100 shadow-sm print:hidden gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {id ? (isEditing ? 'Invoice Generator: Edit' : 'Invoice Overview') : 'Generator: New Invoice'}
          </h1>
          <p className="text-gray-500 font-medium">#{formData.invoiceNumber} — {formData.clientName || 'Draft'}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button onClick={() => setShowSendModal(true)} className="px-4 py-2 bg-green-50 text-green-700 rounded-xl font-bold border border-green-100 hover:bg-green-100 transition-all flex items-center gap-2">
            <span>📧</span> Send
          </button>
          <button onClick={handleExport} className="px-4 py-2 bg-purple-50 text-purple-700 rounded-xl font-bold border border-purple-100 hover:bg-purple-100 transition-all flex items-center gap-2">
            <span>📥</span> Export PDF
          </button>
          <div className="h-6 w-[1px] bg-gray-200 mx-1" />
          <button onClick={handleManualSave} className="px-6 py-2 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all flex items-center gap-2">
            <span>💾</span> {id && !isEditing ? 'Save Changes' : 'Save & Lock'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
        <div className="lg:col-span-2 space-y-6 relative overflow-hidden bg-white p-10 rounded-2xl border border-gray-100 shadow-sm print:shadow-none print:border-none print:p-0">
          
          {/* DIAGONAL WATERMARK */}
          {!settings.isSubscribed && (
            <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center opacity-[0.06] select-none">
              <div className="rotate-[-35deg] text-center scale-125">
                <LogoIcon className="w-64 h-64 mx-auto text-gray-900" />
                <h2 className="text-5xl font-black uppercase tracking-[0.2em] mt-8">IYANA GLOBAL TECHNOLOGIES (Pty) Ltd</h2>
                <p className="text-2xl font-bold mt-2">IGT MODERN INVOICE GENERATOR</p>
              </div>
            </div>
          )}

          <div className="relative z-20">
            <div className="flex justify-between items-start mb-10">
               <div>
                  {formData.logoUrl && <img src={formData.logoUrl} className="h-24 w-24 object-contain mb-4" />}
                  <h2 className="text-4xl font-black text-gray-900 tracking-tighter">INVOICE</h2>
               </div>
               <div className="text-right">
                  <div className="inline-block bg-blue-600 text-white px-4 py-1.5 rounded-lg font-black text-sm mb-4">#{formData.invoiceNumber}</div>
                  <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest">Issue Date: {formData.date}</p>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-10 border-t border-gray-50 pt-10 mb-10">
               <div>
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Billed To</h4>
                  <FormField value={formData.clientName} onChange={v => setFormData(p => ({...p, clientName: v}))} readOnly={!isEditing} placeholder="Client Name" />
                  <FormField value={formData.clientEmail} onChange={v => setFormData(p => ({...p, clientEmail: v}))} readOnly={!isEditing} placeholder="Email" />
                  <FormField value={formData.clientAddress} onChange={v => setFormData(p => ({...p, clientAddress: v}))} readOnly={!isEditing} placeholder="Address" />
               </div>
               <div className="text-right">
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Payment Terms</h4>
                  <p className="text-lg font-bold text-gray-900">Due: {formData.dueDate || 'On Receipt'}</p>
                  <p className="text-sm text-gray-500 mt-2">Please quote invoice number as reference.</p>
               </div>
            </div>

            <table className="w-full text-left mb-10">
               <thead>
                  <tr className="border-b-2 border-gray-900 text-[10px] font-black uppercase tracking-widest">
                     <th className="py-3">Description</th>
                     <th className="py-3 w-20 text-center">Qty</th>
                     <th className="py-3 w-32 text-right">Price</th>
                     <th className="py-3 w-32 text-right">Total</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                  {formData.items.map((item, idx) => (
                    <tr key={item.id}>
                       <td className="py-5 font-bold text-gray-800">{item.description}</td>
                       <td className="py-5 text-center font-bold">{item.quantity}</td>
                       <td className="py-5 text-right font-bold">{currency}{item.unitPrice.toFixed(2)}</td>
                       <td className="py-5 text-right font-black text-gray-900">{currency}{(item.quantity * item.unitPrice).toFixed(2)}</td>
                    </tr>
                  ))}
               </tbody>
            </table>

            <div className="flex justify-end pt-10 border-t-4 border-gray-50">
               <div className="w-64 space-y-4">
                  <div className="flex justify-between text-gray-500 font-bold">
                     <span>Subtotal</span>
                     <span>{currency}{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-2xl font-black text-gray-900">
                     <span>Total</span>
                     <span className="text-blue-600">{currency}{total.toFixed(2)}</span>
                  </div>
               </div>
            </div>
          </div>
        </div>

        <div className="space-y-6 print-hidden">
           <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="text-sm font-black uppercase tracking-widest border-b pb-3">Status Allocation</h3>
              <select value={formData.status} onChange={e => handleStatusChange(e.target.value as any)} className="w-full p-3 bg-gray-50 border rounded-xl font-bold cursor-pointer">
                 {Object.values(InvoiceStatus).map(s => <option key={s} value={s}>{s}</option>)}
              </select>
           </div>
        </div>
      </div>

      {showSendModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] p-10 w-full max-w-lg shadow-2xl animate-in zoom-in duration-300">
            <h3 className="text-2xl font-black mb-6">Send Invoice</h3>
            <div className="p-5 bg-gray-50 rounded-2xl border mb-6">
               <p className="text-[10px] font-black text-gray-400 uppercase mb-1">To</p>
               <p className="text-sm font-black">{formData.clientEmail || 'No Email Set'}</p>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setShowSendModal(false)} className="flex-1 py-4 bg-gray-100 rounded-2xl font-black">Cancel</button>
              <button onClick={handleSendEmail} disabled={!formData.clientEmail} className="flex-[2] py-4 bg-blue-600 text-white rounded-2xl font-black">🚀 Dispatch Invoice</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const FormField: React.FC<{ value: string; onChange: (v: string) => void; readOnly: boolean; placeholder: string }> = ({ value, onChange, readOnly, placeholder }) => (
  <input value={value} onChange={e => onChange(e.target.value)} readOnly={readOnly} placeholder={placeholder} className={`w-full py-2 bg-transparent outline-none transition-all ${readOnly ? 'font-bold text-gray-800' : 'px-3 bg-gray-50 border rounded-lg focus:bg-white mb-2'}`} />
);

export default InvoiceForm;
