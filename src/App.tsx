import { Button } from "./components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger, DialogClose } from "./components/ui/dialog";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { Table, TableHeader, TableHead, TableBody, TableRow, TableCell } from "./components/ui/table";
import { Search, PlusCircle } from 'lucide-react'

export function App() {
  return (
    <div className="p-6 max-w-4xl mx-auto space-y-4">
      <h1 className="text-3xl font-bold">Produtos</h1>

      <div className="flex items-center justify-between">
        <form className="flex items-center gap-2">
        <Input name="id" placeholder="ID do produto"/>
        <Input name="name" placeholder="Nome do produto"/>
        <Button type="submit" variant={"link"}>
          <Search className="w-4 h-4 mr-2" />
          Filtrar resultados
        </Button>
      </form>

        <Dialog>
          <DialogTrigger render={ <Button /> }>
            <PlusCircle className="w-4 h-4 mr-2" />
            Novo Produto
          </DialogTrigger>

          <DialogContent>
            <DialogTitle>Novo Produto</DialogTitle>
            <DialogDescription>Criar um novo produto</DialogDescription>

            <form className="space-y-6">
              <div className="grid grid-cols-4 items-center gap-3">
                <Label htmlFor="name" className="justify-self-end">Produto</Label>
                <input className="col-span-3 p-1" id="name" />
              </div>
             
              <div className="grid grid-cols-4 items-center gap-3">
                <Label htmlFor="price" className="justify-self-end">Preço</Label>
                <input className="col-span-3 p-1" id="price" />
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
            <TableHead>ID</TableHead>
            <TableHead>Produto</TableHead>
            <TableHead>Preço</TableHead>
          </TableHeader>

          <TableBody>
            {Array.from({ length: 10 }).map( (_, i) => {
              return(
                <TableRow key={i}>
                  <TableCell>89sd89sf89</TableCell>
                  <TableCell>Produto {i + 1}</TableCell>
                  <TableCell>R$192,00</TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      
      </div>
    </div>
  )
}
