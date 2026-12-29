import React, { useState } from 'react';
import { Modal } from '@/components/common/Modal';
import { Input } from '@/components/common/Input';
import { Select } from '@/components/common/Select';
import { Button } from '@/components/common/Button';
import { Pill, Calendar, Building, ShieldAlert } from 'lucide-react';
import { useInventory } from '@/context/InventoryContext';
import { Batch, Medicine, MedicineCategory } from '@/types/medicine';

interface AddMedicineModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const initialFormState = {
  name: '',
  genericName: '',
  category: 'Antibiotics' as MedicineCategory,
  dosageForm: 'Tablet' as Medicine['dosageForm'],
  strength: '',
  sku: '',
  unit: 'Strips',
  minimumThreshold: '50',
  locationShelf: '',
  requiresPrescription: true,
  batchNumber: '',
  expiryDate: '',
  quantity: '',
  costPrice: '',
  sellingPrice: '',
  supplier: '',
  storageCondition: 'Room Temperature (15-25°C)' as Batch['storageCondition'],
};

export const AddMedicineModal: React.FC<AddMedicineModalProps> = ({ isOpen, onClose }) => {
  const { addMedicine } = useInventory();
  const [formData, setFormData] = useState(initialFormState);
  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (formError) setFormError(null);
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const quantity = Number(formData.quantity);
    const costPrice = Number(formData.costPrice);
    const sellingPrice = Number(formData.sellingPrice);
    const minimumThreshold = Number(formData.minimumThreshold || 0);

    if (quantity < 0 || Number.isNaN(quantity)) {
      setFormError('Stock quantity must be zero or a positive number.');
      return;
    }
    if (costPrice < 0 || sellingPrice < 0 || Number.isNaN(costPrice) || Number.isNaN(sellingPrice)) {
      setFormError('Cost and selling prices must be valid non-negative numbers.');
      return;
    }

    addMedicine({
      name: formData.name,
      genericName: formData.genericName,
      category: formData.category,
      dosageForm: formData.dosageForm,
      strength: formData.strength,
      sku: formData.sku,
      unit: formData.unit,
      minimumThreshold,
      locationShelf: formData.locationShelf,
      requiresPrescription: formData.requiresPrescription,
      batchNumber: formData.batchNumber,
      expiryDate: formData.expiryDate,
      quantity,
      costPrice,
      sellingPrice,
      supplier: formData.supplier,
      storageCondition: formData.storageCondition,
    });

    setSuccessMessage(true);
    setFormData(initialFormState);
    setTimeout(() => {
      setSuccessMessage(false);
      onClose();
    }, 900);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Register New Medicine"
      description="Add a new pharmaceutical item and initialize its primary batch in inventory"
      maxWidth="2xl"
    >
      {successMessage ? (
        <div className="py-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <Pill className="h-6 w-6" />
          </div>
          <h4 className="mt-3 text-base font-semibold text-navy-900">Medicine Added Successfully</h4>
          <p className="mt-1 text-xs text-navy-500">
            Item registered into the catalog with real-time expiry monitoring enabled.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Section 1: Clinical Drug Identification */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-700 flex items-center gap-1.5 mb-3">
              <Pill className="h-3.5 w-3.5" />
              1. Drug Identification & Specifications
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <Input
                label="Brand / Commercial Name *"
                placeholder="e.g. Augmentin 625 Duo"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <Input
                label="Active Ingredient / Generic Name *"
                placeholder="e.g. Amoxicillin & Potassium Clavulanate"
                name="genericName"
                value={formData.genericName}
                onChange={handleChange}
                required
              />
              <Select
                label="Therapeutic Category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                options={[
                  { label: 'Antibiotics', value: 'Antibiotics' },
                  { label: 'Analgesics & Antipyretics', value: 'Analgesics' },
                  { label: 'Cardiovascular', value: 'Cardiovascular' },
                  { label: 'Diabetes & Metabolism', value: 'Diabetes' },
                  { label: 'Respiratory & Pulmonary', value: 'Respiratory' },
                  { label: 'Gastrointestinal', value: 'Gastrointestinal' },
                  { label: 'Emergency & Critical Care', value: 'Emergency & Critical Care' },
                ]}
              />
              <div className="grid grid-cols-2 gap-2">
                <Select
                  label="Dosage Form"
                  name="dosageForm"
                  value={formData.dosageForm}
                  onChange={handleChange}
                  options={[
                    { label: 'Tablet', value: 'Tablet' },
                    { label: 'Capsule', value: 'Capsule' },
                    { label: 'Syrup / Liquid', value: 'Syrup' },
                    { label: 'Injection / Vial', value: 'Injection' },
                    { label: 'Inhaler', value: 'Inhaler' },
                    { label: 'Ointment', value: 'Ointment' },
                  ]}
                />
                <Input
                  label="Strength"
                  placeholder="e.g. 625mg, 100IU"
                  name="strength"
                  value={formData.strength}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Section 2: Initial Batch & Expiry Setup */}
          <div className="border-t border-navy-100 pt-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-700 flex items-center gap-1.5 mb-3">
              <Calendar className="h-3.5 w-3.5" />
              2. Initial Inward Batch & Expiry Timeline
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <Input
                label="Batch / Lot Number *"
                placeholder="e.g. AUG-2026-X1"
                name="batchNumber"
                value={formData.batchNumber}
                onChange={handleChange}
                required
              />
              <Input
                label="Expiry Date *"
                type="date"
                name="expiryDate"
                value={formData.expiryDate}
                onChange={handleChange}
                required
              />
              <Input
                label="Units In Stock *"
                type="number"
                placeholder="e.g. 100"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Section 3: Pricing & Storage Parameters */}
          <div className="border-t border-navy-100 pt-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-700 flex items-center gap-1.5 mb-3">
              <Building className="h-3.5 w-3.5" />
              3. Pricing, Location & Supplier
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <Input
                label="Unit Cost ($) *"
                type="number"
                step="0.01"
                placeholder="4.20"
                name="costPrice"
                value={formData.costPrice}
                onChange={handleChange}
                required
              />
              <Input
                label="Selling Price ($) *"
                type="number"
                step="0.01"
                placeholder="7.50"
                name="sellingPrice"
                value={formData.sellingPrice}
                onChange={handleChange}
                required
              />
              <Input
                label="Shelf / Bin Location"
                placeholder="e.g. Rack B-04"
                name="locationShelf"
                value={formData.locationShelf}
                onChange={handleChange}
              />
              <div className="sm:col-span-2">
                <Select
                  label="Storage Requirement"
                  name="storageCondition"
                  value={formData.storageCondition}
                  onChange={handleChange}
                  options={[
                    { label: 'Room Temperature (15-25°C)', value: 'Room Temperature (15-25°C)' },
                    { label: 'Refrigerated Cold Chain (2-8°C)', value: 'Refrigerated (2-8°C)' },
                    { label: 'Cool Dry Protected Place', value: 'Cool Dry Place' },
                    { label: 'Schedule II Controlled Substance (Vault)', value: 'Controlled Substance' },
                  ]}
                />
              </div>
              <Input
                label="Supplier Name"
                placeholder="e.g. Novartis Healthcare"
                name="supplier"
                value={formData.supplier}
                onChange={handleChange}
              />
              <div>
                <Input
                  label="Low-Stock Alert Threshold"
                  type="number"
                  placeholder="30"
                  name="minimumThreshold"
                  value={formData.minimumThreshold}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {formError && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700 font-medium">
              {formError}
            </div>
          )}

          {/* Regulatory note */}
          <div className="flex items-start gap-2.5 rounded-lg bg-brand-50/70 p-3 border border-brand-100 text-xs text-brand-900">
            <ShieldAlert className="h-4 w-4 shrink-0 text-brand-600 mt-0.5" />
            <span>
              All registered batches automatically enter Medtech Omne's First-Expired, First-Out (FEFO)
              algorithm for risk prioritization and dispensary alerts.
            </span>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-navy-100">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save &amp; Activate Monitoring
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};

