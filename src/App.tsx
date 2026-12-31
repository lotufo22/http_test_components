import { useState, type SubmitEvent } from 'react'
import { Button } from "./components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger, DialogClose } from "./components/ui/dialog";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { Table, TableHeader, TableHead, TableBody, TableRow, TableCell } from "./components/ui/table";
import { Search, PlusCircle, Trash2 } from 'lucide-react'

type Produto = {
  id: string,
  name: string,
  price: number
}

const formatPrice = Intl.NumberFormat("pt-BR", {style: "currency", currency: "BRL"})

export function App() {
  const [products, setProducts] = useState<Produto[]>([])
  const [open, setOpen] = useState(false)
  const [filters, setFilters] = useState({id: "", name: ""})
  const [productToRemove, setProductToRemove] = useState<Produto | null>(null)

  function addProduct(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get("name")).trim()
    const price = Number(data.get("price"))

    if(!name) return

    const newProduct: Produto = {id: crypto.randomUUID().slice(0, 8), name, price}
    setProducts((current) => [...current, newProduct])
    setOpen(false)
  }

  function removeProduct(id: string) {
    setProducts((current) => current.filter(product => product.id !== id))
  }

  function handleFilter(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setFilters({
      id: String(data.get("id")).trim().toLowerCase(),
      name: String(data.get("name")).trim().toLowerCase()
    })
  }

  const filteredProducts = products.filter(product => 
    product.id.toLowerCase().includes(filters.id) &&
    product.name.toLowerCase().includes(filters.name)
  )

  function confirmRemove() {
    if(!productToRemove) return
    removeProduct(productToRemove.id)
    setProductToRemove(null)
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-4">
      <h1 className="text-3xl font-bold">Produtos</h1>

      <div className="flex items-center justify-between">
        <form onSubmit={handleFilter} onReset={() => setFilters({id: "", name: ""})} className="flex items-center gap-2">
        <Input name="id" placeholder="ID do produto"/>
        <Input name="name" placeholder="Nome do produto"/>
        <Button type='reset' variant={"outline"}>
          Limpar
        </Button>
        <Button type="submit" variant={"link"}>
          <Search className="w-4 h-4 mr-2" />
          Filtrar resultados
        </Button>
      </form>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={ <Button /> }>
            <PlusCircle className="w-4 h-4 mr-2" />
            Novo Produto
          </DialogTrigger>

          <DialogContent>
            <DialogTitle>Novo Produto</DialogTitle>
            <DialogDescription>Criar um novo produto</DialogDescription>

            <form onSubmit={addProduct} className="space-y-6">
              <div className="grid grid-cols-4 items-center gap-3">
                <Label htmlFor="name" className="justify-self-end">Produto</Label>
                <input className="col-span-3 p-1" id="name" name='name' required />
              </div>
             
              <div className="grid grid-cols-4 items-center gap-3">
                <Label htmlFor="price" className="justify-self-end">Preço</Label>
                <input className="col-span-3 p-1" id="price" name='price' type='number' min='0' step='0.01' required />
              </div>

              <DialogFooter>
                <DialogClose render={<Button type="button" variant="outline" />}>
                  Cancelar
                </DialogClose>
                <Button type="submit">Salvar</Button>
              </DialogFooter>
            </form>
          </DialogContent>

        </Dialog>
      </div>

      <div className="border rounded-lg p-2">

        <Table>
          <TableHeader>
            <TableRow className='hover:bg-transparent'>
              <TableHead>ID</TableHead>
              <TableHead>Produto</TableHead>
              <TableHead>Preço</TableHead>
              <TableHead className='text-right'>Ação</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {filteredProducts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className='text-center text-muted-foreground'>
                  {products.length === 0 ? "Nenhum produto cadastrado": "Nenhum produto encontrado"}
                </TableCell>
              </TableRow>
            ) : (
              filteredProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>{product.id}</TableCell>
                  <TableCell>{product.name}</TableCell>
                  <TableCell>{formatPrice.format(product.price)}</TableCell>
                  <TableCell className='text-right'>
                    <Button
                    variant={"destructive"}
                    size={"icon-sm"}
                    aria-label={`Remover ${product.name}`}
                    onClick={() => setProductToRemove(product)}>
                      <Trash2 />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      
      </div>

      <Dialog
        open={productToRemove !== null}
        onOpenChange={(isOpen) => {
          if(!isOpen) setProductToRemove(null)
        }}
      >
        <DialogContent>
          <DialogTitle>Remover produto</DialogTitle>
          <DialogDescription>
            Deseja remover o produto {productToRemove?.name}?
          </DialogDescription>
        
          <DialogFooter>
            <DialogClose render={<Button type='button' variant={"outline"} />}>
              Cancelar
            </DialogClose>
            <Button variant={'destructive'} onClick={confirmRemove}>
              Remover
            </Button>
          </DialogFooter>
        </DialogContent>

      </Dialog>
    </div>
  )
}
