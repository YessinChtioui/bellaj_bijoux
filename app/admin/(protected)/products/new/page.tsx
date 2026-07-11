import { ProductForm } from '@/components/admin/ProductForm'

export default function NewProductPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-heading">Add New Product</h1>
        <p className="text-muted-foreground">Create a new jewelry piece in your catalog.</p>
      </div>
      
      <ProductForm />
    </div>
  )
}
