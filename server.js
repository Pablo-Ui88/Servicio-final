import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';

const app = express();
dotenv.config();
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

const port = 3001;


const productos = [
  { id: 1, producto: 'Empanada de Carne', precio: 3.50 },
  { id: 2, producto: 'Arepa de Huevo', precio: 4.25 },
  { id: 3, producto: 'Salchipapa Clásica', precio: 9.80 },
  { id: 4, producto: 'Choriperro Especial', precio: 12.50 },
  { id: 5, producto: 'Aborrajado', precio: 6.00 }
];

const usuario = [
    { id: 1, nombre: 'Juan', telefono: '123456789', correo: 'juanperez@gmail.com' },
    { id: 2, nombre: 'Maria', telefono: '987654321', correo: 'mariarodriguez@gmail.com' },
    { id: 3, nombre: 'Pedro', telefono: '456789123', correo: 'pedrogonzalez@gmail.com' },
    { id: 4, nombre: 'Ana', telefono: '789123456', correo: 'anamartinez@gmail.com' },
]


let orders = [
    {
        id: 1,
        nombre: "Juan",
        ids: [1, 2, 3,],
        nombreps: "Empanada de Carne, Arepa de Huevo, Salchipapa Clásica",
        total: 21.55,
        estado: "En proceso"
    }
];

function calc(ids) {
    let total = 0;
    if (!Array.isArray(ids)) {
        return total;
    }
    ids.forEach(ids => {
        const producto = productos.find(producto => producto.id === ids);
        if (producto) {
            total += producto.precio;
        }
    });
    return total;
}
//////Nombres llamada
function nombresProductos(ids) {
    return productos
    .filter(productos => ids.includes(productos.id))
    .map(productos => productos.producto)
    .join(', ');
}

app.get('/productos', (req, res) => {
    res.status(200).json({
        message: "Lista de productos",
        DATA:productos
    });
})

app.get('/productos/:id', (req, res) => {
    const { id } = req.params;
    const producto = productos.find(productos => productos.id == id);
    if (!producto) {
        res.status(404).json({ message: 'Producto no encontrado' });
    } else {
        res.status(200).json({
            message: "Producto encontrado",
            DATA: producto
        });
    }
});

app.post('/productos', (req, res) => {
    const { producto, precio } = req.body;
    const id = productos.length + 1;
    const nuevoProducto = { id, producto, precio };
    productos.push(nuevoProducto);
    res.status(201).json({
        message: "Producto agregado",
        DATA: nuevoProducto
    });
});

app.put('/productos/:id', (req, res) => {
    const { id } = req.params;
    const { producto, precio } = req.body;
    res.status(200).json({
        message: "Producto actualizado",
        DATA: { id, producto, precio }
    })
})

app.delete('/productos/:id', (req, res) => {
    const { id } = req.params;
    const producto = productos.find(productos => productos.id == id);
    if (!producto) {
        res.status(404).json({ message: 'Producto no encontrado' });
    } else {
        const index = productos.indexOf(producto);
        productos.splice(index, 1);
        res.status(200).json({ message: 'Producto eliminado', DATA: producto });
    }
})

app.post('/orders', (req, res) => {
    const { nombre, ids, estado } = req.body;
    const id = orders.length + 1;
    const nombreps = nombresProductos(ids);
    const total = calc(ids);

    if (id){
    const nuevoPedido = { id, nombre, ids, nombreps, total, estado };
    orders.push(nuevoPedido);
    res.status(201).json({
        message: "Pedido creado",
        DATA: nuevoPedido
        
    });} else {
        res.status(400).json({ message: 'Error al crear el pedido' });
    }
    })



    
app.put('/orders/:id', (req, res) => {
    const { id } = req.params;
    const pedido = orders.find(orders => orders.id == id);
    const { nombre, ids, estado } = req.body;
    if (!pedido) {
        res.status(404).json({ message: 'Pedido no encontrado' });
    } else {
        pedido.nombre = nombre;
        pedido.ids = ids;
        pedido.nombreps = nombresProductos(ids);
        pedido.total = calc(ids);
        pedido.estado = estado;
        res.status(200).json({
            message: "Pedido actualizado",
            DATA: pedido
        })
    }

  
});

app.delete('/orders/:id', (req, res) => {
  const { id } = req.params;
  

  const index = orders.findIndex(orders => orders.id == id);
  
  if (index === -1) {
    return res.status(404).json({ message: 'Pedido no encontrado' });
  }


  const pedidoEliminado = orders[index];
  
  orders.splice(index, 1);

  res.status(200).json({
    message: 'Pedido eliminado correctamente',
    DATA: pedidoEliminado
  });
});


app.get('/orders', (req, res) => {
    res.status(200).json({
        message: "Lista de orders",
        DATA: orders
    });
});
app.get('/orders/:id', (req, res) => {
    const { id } = req.params;
    const pedido = orders.find(orders => orders.id == id);
    if (!pedido) {
        res.status(404).json({ message: 'Pedido no encontrado' });
    }else{
        res.status(200).json({
            message: "Pedido encontrado",
            DATA: pedido
        })
        }

});

app.listen(port, () => {
    console.log(`Servidor escuchando en el puerto ${port}`);
});
    




