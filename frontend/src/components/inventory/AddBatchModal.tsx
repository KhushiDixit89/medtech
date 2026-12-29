import React, { useState } from 'react';
import { Modal } from '@/components/common/Modal';
import { Input } from '@/components/common/Input';
import { Select } from '@/components/common/Select';
import { Button } from '@/components/common/Button';
import { Batch, Medicine } from '@/types/medicine';
import { useInventory } from '@/context/InventoryContext';
import { Boxes } from 'lucide-react';

interface AddBatchModalProps {
  medicine: Medicine | null;
  onClose: () => void;
}

export const AddBatchModal: React.FC<AddBatchModalProps> = ({ medicine, onClose }) => {
  const { addBatch } = useInventory();
  const [batchNumber, setBatchNumber] = useState('');
  const [quantity, setQuantity] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [manufactureDate, setManufactureDate] = useState('');
  const [costPrice, setCostPrice] = useState('');
  const [sellingPrice, setSellingPrice] = useState('');
  const [supplier, setSupplier] = useState('');
  const [storageCondition, setStorageCondition] =
    useState<Batch['storageCondition']>('Room Temperature (15-25°C)');
  const [error, setError] = useState<string | null>(null);

  const resetForm = () => {
    setBatchNumber('');
    setQuantity('');
    setExpiryDate('');
    setManufactureDate('');
    setCostPrice('');
    setSellingPrice('');
    setSupplier('');
    setStorageCondition('Room Temperature (15-25°C)');
    setError(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!medicine) return;

    const qty = Number(quantity);
    const cost = Number(costPrice);
    const sell = Number(sellingPrice);
    if (!batchNumber.trim()) {
      setError('Batch / lot number is required.');
      return;
    }
    if (Number.isNaN(qty) || qty <= 0) {
      setError('Quantity must be greater than zero.');
      return;
    }
    if (Number.isNaN(cost) || cost < 0 || Number.isNaN(sell) || sell < 0) {
      setError('Prices must be valid non-negative numbers.');
      return;
    }
    if (manufactureDate && expiryDate && expiryDate <= manufactureDate) {
      setError('Expiry date must be later than manufacturing date.');
      return;
    }

    addBatch(medicine.id, {
      batchNumber,
      quantity: qty,
      expiryDate,
      manufactureDate: manufactureDate || undefined,
      costPrice: cost,
      sellingPrice: sell,
      supplier,
      storageCondition,
    });
    handleClose();
  };

  return (
    <Modal
      isOpen={Boolean(medicine)}
      onClose={handleClose}
      title={medicine ? `Add Batch — ${medicine.name}` : 'Add Batch'}
      description="Register a new inward lot and recalculate stock & FEFO priority order"
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Input
            label="Batch / Lot Number *"
            placeholder="e.g. LOT-2026-09"
            value={batchNumber}
            onChange={(e) => setBatchNumber(e.target.value)}
            required
          />
          <Input
            label="Quantity *"
            type="number"
            min="1"
            placeholder="e.g. 50"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
          />
          <Input
            label="Manufacturing Date"
            type="date"
            value={manufactureDate}
            onChange={(e) => setManufactureDate(e.target.value)}
          />
          <Input
            label="Expiry Date *"
            type="date"
            value={expiryDate}
            onChange={(e) => setExpiryDate(e.target.value)}
            required
          />
          <Input
            label="Unit Cost ($) *"
            type="number"
            step="0.01"
            min="0"
            placeholder="4.50"
            value={costPrice}
            onChange={(e) => setCostPrice(e.target.value)}
            required
          />
          <Input
            label="Selling Price ($) *"
            type="number"
            step="0.01"
            min="0"
            placeholder="7.90"
            value={sellingPrice}
            onChange={(e) => setSellingPrice(e.target.value)}
            required
          />
          <Input
            label="Supplier"
            placeholder="e.g. Cipla Ltd"
            value={supplier}
            onChange={(e) => setSupplier(e.target.value)}
          />
          <Select
            label="Storage Condition"
            value={storageCondition}
            onChange={(e) => setStorageCondition(e.target.value as Batch['storageCondition'])}
            options={[
              { label: 'Room Temperature (15-25°C)', value: 'Room Temperature (15-25°C)' },
              { label: 'Refrigerated (2-8°C)', value: 'Refrigerated (2-8°C)' },
              { label: 'Cool Dry Place', value: 'Cool Dry Place' },
              { label: 'Controlled Substance', value: 'Controlled Substance' },
            ]}
          />
        </div>

        {error && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700 font-medium">
            {error}
          </div>
        )}

        <div className="flex items-center justify-end gap-2.5 border-t border-navy-100 pt-3">
          <Button type="button" variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" leftIcon={<Boxes className="h-4 w-4" />}>
            Save Batch
          </Button>
        </div>
      </form>
    </Modal>
  );
};
