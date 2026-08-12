import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Save, 
  Plus, 
  Trash2, 
  Image as ImageIcon, 
  Package, 
  Sparkles, 
  Tag, 
  List, 
  Settings, 
  Search,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { Product, ProductVariant } from '../../../types';

interface ProductFormTabProps {
  productIdToEdit?: string | null;
  onCancel: () => void;
  onSaveSuccess: () => void;
}

export const ProductFormTab: React.FC<ProductFormTabProps> = ({
  productIdToEdit,
  onCancel,
  onSaveSuccess
}) => {
  const { products, addProduct, updateProduct, categories, showToast } = useStore();

  const isEditing = Boolean(productIdToEdit);
  const existingProduct = isEditing ? products.find((p) => p.id === productIdToEdit) : null;

  // Form State
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [price, setPrice] = useState<number>(0);
  const [comparePrice, setComparePrice] = useState<number>(0);
  const [category, setCategory] = useState<string>('Technology Accessories');
  const [brand, setBrand] = useState('ELITEHIVE');
  const [stock, setStock] = useState<number>(20);
  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  
  // Badges & Flags
  const [isFeatured, setIsFeatured] = useState(false);
  const [isBestSeller, setIsBestSeller] = useState(false);
  const [isNewArrival, setIsNewArrival] = useState(true);
  const [badge, setBadge] = useState('');

  // Images List
  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1000&q=80'
  ]);
  const [newImageUrl, setNewImageUrl] = useState('');

  // Features Bullet Points
  const [features, setFeatures] = useState<string[]>([
    'Crafted with premium durable materials for long lifespan',
    'Backed by ELITEHIVE 1-Year Comprehensive Warranty'
  ]);
  const [newFeatureText, setNewFeatureText] = useState('');

  // Specifications Key-Values
  const [specs, setSpecs] = useState<Array<{ key: string; value: string }>>([
    { key: 'Material', value: 'Aerospace Grade Aluminum' },
    { key: 'Warranty', value: '1 Year Manufacturer Guarantee' }
  ]);
  const [specKey, setSpecKey] = useState('');
  const [specVal, setSpecVal] = useState('');

  // Variants
  const [variants, setVariants] = useState<ProductVariant[]>([]);
  const [variantName, setVariantName] = useState('');
  const [variantSku, setVariantSku] = useState('');
  const [variantPrice, setVariantPrice] = useState<number>(0);
  const [variantStock, setVariantStock] = useState<number>(10);

  // SEO Fields
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');

  // Pre-populate if editing
  useEffect(() => {
    if (existingProduct) {
      setName(existingProduct.name || '');
      setSku(existingProduct.sku || '');
      setPrice(existingProduct.price || 0);
      setComparePrice(existingProduct.compareAtPrice || 0);
      setCategory(existingProduct.category || categories[0] || 'Technology Accessories');
      setBrand(existingProduct.brand || 'ELITEHIVE');
      setStock(existingProduct.stock || 0);
      setShortDescription(existingProduct.shortDescription || '');
      setDescription(existingProduct.description || '');
      setIsFeatured(Boolean(existingProduct.isFeatured));
      setIsBestSeller(Boolean(existingProduct.isBestSeller));
      setIsNewArrival(Boolean(existingProduct.isNewArrival));
      setBadge(existingProduct.badge || '');
      if (existingProduct.images && existingProduct.images.length > 0) {
        setImages(existingProduct.images);
      }
      if (existingProduct.features && existingProduct.features.length > 0) {
        setFeatures(existingProduct.features);
      }
      if (existingProduct.specifications) {
        setSpecs(Object.entries(existingProduct.specifications).map(([key, value]) => ({ key, value })));
      }
      if (existingProduct.variants) {
        setVariants(existingProduct.variants);
      }
      setSeoTitle(existingProduct.seoTitle || '');
      setSeoDescription(existingProduct.seoDescription || '');
    }
  }, [productIdToEdit]);

  // Image handlers
  const handleAddImage = () => {
    if (newImageUrl.trim()) {
      setImages((prev) => [...prev, newImageUrl.trim()]);
      setNewImageUrl('');
    }
  };

  const handleRemoveImage = (index: number) => {
    if (images.length === 1) {
      showToast('At least one image URL is required.', 'error');
      return;
    }
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  // Feature handlers
  const handleAddFeature = () => {
    if (newFeatureText.trim()) {
      setFeatures((prev) => [...prev, newFeatureText.trim()]);
      setNewFeatureText('');
    }
  };

  const handleRemoveFeature = (index: number) => {
    setFeatures((prev) => prev.filter((_, i) => i !== index));
  };

  // Spec handlers
  const handleAddSpec = () => {
    if (specKey.trim() && specVal.trim()) {
      setSpecs((prev) => [...prev, { key: specKey.trim(), value: specVal.trim() }]);
      setSpecKey('');
      setSpecVal('');
    }
  };

  const handleRemoveSpec = (index: number) => {
    setSpecs((prev) => prev.filter((_, i) => i !== index));
  };

  // Variant handlers
  const handleAddVariant = () => {
    if (variantName.trim()) {
      const v: ProductVariant = {
        id: `v-${Date.now()}`,
        name: variantName.trim(),
        sku: variantSku.trim() || `${sku}-${variantName.trim().toUpperCase()}`,
        price: variantPrice || price,
        stock: variantStock,
        options: { Option: variantName.trim() }
      };
      setVariants((prev) => [...prev, v]);
      setVariantName('');
      setVariantSku('');
      setVariantPrice(0);
      setVariantStock(10);
    }
  };

  const handleRemoveVariant = (id: string) => {
    setVariants((prev) => prev.filter((v) => v.id !== id));
  };

  // Submit Handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !sku.trim() || price <= 0) {
      showToast('Please fill in Product Name, SKU, and a valid Price.', 'error');
      return;
    }

    const generateSlug = (str: string) =>
      str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const specObj: Record<string, string> = {};
    specs.forEach((s) => {
      if (s.key) specObj[s.key] = s.value;
    });

    const productPayload: Product = {
      id: existingProduct ? existingProduct.id : `prod-custom-${Date.now()}`,
      slug: existingProduct ? existingProduct.slug : generateSlug(name),
      name: name.trim(),
      sku: sku.trim().toUpperCase(),
      price: Number(price),
      compareAtPrice: comparePrice > 0 ? Number(comparePrice) : undefined,
      currency: 'USD',
      category: category as any,
      brand: brand.trim() || 'ELITEHIVE',
      stock: Number(stock),
      shortDescription: shortDescription.trim(),
      description: description.trim(),
      images: images.length > 0 ? images : ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1000&q=80'],
      rating: existingProduct ? existingProduct.rating : 5.0,
      reviewCount: existingProduct ? existingProduct.reviewCount : 1,
      isFeatured,
      isBestSeller,
      isNewArrival,
      badge: badge.trim() || undefined,
      features: features.length > 0 ? features : ['Quality guaranteed by ELITEHIVE'],
      specifications: specObj,
      variants: variants.length > 0 ? variants : undefined,
      shippingInformation: 'Free Express Shipping on orders over $50. Ships within 24 business hours.',
      returnInformation: '30-day money-back guarantee with hassle-free returns.',
      seoTitle: seoTitle.trim() || `${name.trim()} | ELITEHIVE STORE`,
      seoDescription: seoDescription.trim() || shortDescription.trim(),
      createdAt: existingProduct ? existingProduct.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (isEditing) {
      updateProduct(productPayload);
      showToast(`Product "${name}" updated successfully.`, 'success');
    } else {
      addProduct(productPayload);
      showToast(`New product "${name}" added to catalog.`, 'success');
    }

    onSaveSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-xl font-black text-white tracking-tight">
              {isEditing ? `Edit Product: ${existingProduct?.name}` : 'Add New Product'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Fill in basic properties, pricing, media images, stock levels, variants, and SEO attributes.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl text-xs transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-2 transition-colors shadow-lg shadow-amber-500/10"
          >
            <Save className="w-4 h-4" />
            <span>{isEditing ? 'Save Product Updates' : 'Publish Product'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Primary Details (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* General Information */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
              <Package className="w-4 h-4 text-amber-400" />
              <span>General Information</span>
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Product Title *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. HiveCharge Pro 3-in-1 MagSafe Wireless Dock"
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">SKU Code *</label>
                <input
                  type="text"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder="e.g. EH-TECH-001"
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Brand Name</label>
                <input
                  type="text"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  placeholder="e.g. ELITEHIVE"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Short Description (Summary)</label>
              <input
                type="text"
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder="Brief 1-2 sentence highlights for product cards..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Full Detailed Description</label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Comprehensive description of craftsmanship, features, materials, and usage..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          {/* Images Gallery Manager */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
              <ImageIcon className="w-4 h-4 text-amber-400" />
              <span>Product Images & Media Gallery</span>
            </h3>

            <div className="flex gap-2">
              <input
                type="url"
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
                placeholder="Enter image URL (Unsplash, CDN, or HTTPS image link)..."
                className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
              <button
                type="button"
                onClick={handleAddImage}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Image</span>
              </button>
            </div>

            {/* Preview Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {images.map((url, idx) => (
                <div key={idx} className="relative group rounded-xl overflow-hidden bg-slate-800 border border-slate-700 aspect-square">
                  <img src={url} alt={`Image ${idx + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="absolute top-1.5 right-1.5 p-1 bg-rose-600/90 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Remove Image"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  {idx === 0 && (
                    <span className="absolute bottom-1.5 left-1.5 bg-amber-500 text-slate-950 px-2 py-0.5 rounded text-[9px] font-black uppercase">
                      Primary
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Product Variants Manager */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
              <List className="w-4 h-4 text-amber-400" />
              <span>Product Variants (Colors, Sizes, Options)</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
              <input
                type="text"
                placeholder="Variant Name (e.g. Matte Black)"
                value={variantName}
                onChange={(e) => setVariantName(e.target.value)}
                className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              />
              <input
                type="text"
                placeholder="Variant SKU"
                value={variantSku}
                onChange={(e) => setVariantSku(e.target.value)}
                className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono"
              />
              <input
                type="number"
                placeholder="Price Override ($)"
                value={variantPrice || ''}
                onChange={(e) => setVariantPrice(Number(e.target.value))}
                className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              />
              <button
                type="button"
                onClick={handleAddVariant}
                className="bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold px-3 py-2 rounded-xl text-xs border border-slate-700 flex items-center justify-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Variant</span>
              </button>
            </div>

            {/* Existing Variants Table */}
            {variants.length > 0 && (
              <div className="space-y-2 pt-2">
                {variants.map((v) => (
                  <div key={v.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 border border-slate-800 text-xs text-slate-300">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-white">{v.name}</span>
                      <span className="font-mono text-[10px] text-amber-400">{v.sku}</span>
                      <span className="text-slate-400">${v.price.toFixed(2)}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveVariant(v.id)}
                      className="text-rose-400 hover:text-rose-300"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Features Bullets & Specs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Features List */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Features Highlights</span>
              </h3>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. 15W MagSafe Fast Charging"
                  value={newFeatureText}
                  onChange={(e) => setNewFeatureText(e.target.value)}
                  className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
                <button
                  type="button"
                  onClick={handleAddFeature}
                  className="bg-amber-500 text-slate-950 font-bold px-3 py-2 rounded-xl text-xs shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <ul className="space-y-2 text-xs text-slate-300">
                {features.map((f, idx) => (
                  <li key={idx} className="flex items-center justify-between p-2 rounded-lg bg-slate-800/40">
                    <span className="truncate pr-2">• {f}</span>
                    <button type="button" onClick={() => handleRemoveFeature(idx)} className="text-slate-500 hover:text-rose-400">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specifications Key-Values */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
                <Settings className="w-4 h-4 text-amber-400" />
                <span>Specifications</span>
              </h3>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Property (Material)"
                  value={specKey}
                  onChange={(e) => setSpecKey(e.target.value)}
                  className="w-1/2 bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  placeholder="Value (Aluminum)"
                  value={specVal}
                  onChange={(e) => setSpecVal(e.target.value)}
                  className="w-1/2 bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-2 text-xs text-white"
                />
                <button
                  type="button"
                  onClick={handleAddSpec}
                  className="bg-amber-500 text-slate-950 font-bold px-3 py-2 rounded-xl text-xs shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-2 text-xs text-slate-300">
                {specs.map((s, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-slate-800/40">
                    <span><strong className="text-amber-400">{s.key}:</strong> {s.value}</span>
                    <button type="button" onClick={() => handleRemoveSpec(idx)} className="text-slate-500 hover:text-rose-400">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Right Column: Pricing, Category, Stock & SEO (1 col) */}
        <div className="space-y-6">
          
          {/* Organization & Category */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-3">
              Category & Classification
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Product Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Badge Tag Label</label>
              <input
                type="text"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                placeholder="e.g. Save $20, Top Rated, New"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500"
              />
            </div>

            <div className="pt-2 space-y-2.5">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="rounded border-slate-700 bg-slate-800 text-amber-500 focus:ring-amber-400"
                />
                <span>Show in Featured Homepage Section</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={isBestSeller}
                  onChange={(e) => setIsBestSeller(e.target.checked)}
                  className="rounded border-slate-700 bg-slate-800 text-amber-500 focus:ring-amber-400"
                />
                <span>Tag as Best Seller</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={isNewArrival}
                  onChange={(e) => setIsNewArrival(e.target.checked)}
                  className="rounded border-slate-700 bg-slate-800 text-amber-500 focus:ring-amber-400"
                />
                <span>Tag as New Arrival</span>
              </label>
            </div>
          </div>

          {/* Pricing & Inventory Stock */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-3">
              Pricing & Inventory
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Sales Price ($) *</label>
              <input
                type="number"
                step="0.01"
                value={price || ''}
                onChange={(e) => setPrice(Number(e.target.value))}
                placeholder="49.99"
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white font-bold text-amber-400 placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Compare At Price ($)</label>
              <input
                type="number"
                step="0.01"
                value={comparePrice || ''}
                onChange={(e) => setComparePrice(Number(e.target.value))}
                placeholder="69.99"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
              <p className="text-[10px] text-slate-400 mt-1">Leave empty if no strikethrough discount price.</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">In-Stock Quantity *</label>
              <input
                type="number"
                value={stock}
                onChange={(e) => setStock(Number(e.target.value))}
                placeholder="20"
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white font-bold placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          {/* SEO Metadata */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-3 flex items-center gap-2">
              <Search className="w-4 h-4 text-amber-400" />
              <span>Search Engine Optimization (SEO)</span>
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">SEO Title Tag</label>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder="Title as rendered in search engines..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">SEO Meta Description</label>
              <textarea
                rows={3}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                placeholder="150-160 character meta snippet for search snippets..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500"
              />
            </div>
          </div>

        </div>
      </div>
    </form>
  );
};
