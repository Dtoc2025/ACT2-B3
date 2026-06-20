import promptSync from 'prompt-sync';
import { calcularSubtotal, calcularIVA, calcularTotal } from './modules/calculos.js';

const TASA_IVA = 19;
const prompt = promptSync({ sigint: true });

// Inventario
interface Producto {
    id: number;
    nombre: string;
    precio: number;
    cantidad: number;
}

let inventario: Producto[] = [];
let nextId = 1;

function mostrarMenu() {
    console.log("\n" + "=".repeat(50));
    console.log("SISTEMA DE VENTAS - CALCULO DE IVA");
    console.log("=".repeat(50));
    console.log("1. Calcular compra");
    console.log("2. Ver inventario");
    console.log("3. Agregar producto al inventario");
    console.log("4. Eliminar producto del inventario");
    console.log("5. Salir");
    console.log("=".repeat(50));
}

function calcularCompra() {
    console.log("\n--- CALCULAR COMPRA ---");
    
    const productos: number[] = [];
    let continuar = true;
    
    while (continuar) {
        const precio = prompt("Ingrese precio del producto (0 para terminar): ");
        const precioNum = parseFloat(precio);
        
        if (isNaN(precioNum) || precioNum < 0) {
            console.log("Precio invalido.");
            continue;
        }
        
        if (precioNum === 0) {
            continuar = false;
            continue;
        }
        
        productos.push(precioNum);
        console.log("Producto agregado. Total: " + productos.length);
    }
    
    if (productos.length === 0) {
        console.log("No hay productos en la compra.");
        return;
    }
    
    const subtotal = calcularSubtotal(productos);
    const iva = calcularIVA(subtotal, TASA_IVA);
    const total = calcularTotal(subtotal, iva);
    
    console.log("\n--- RESULTADO ---");
    console.log("Productos: " + productos.length);
    console.log("Subtotal: $" + subtotal.toFixed(0));
    console.log("IVA (" + TASA_IVA + "%): $" + iva.toFixed(0));
    console.log("Total: $" + total.toFixed(0));
}

function mostrarInventario() {
    console.log("\n--- INVENTARIO ---");
    
    if (inventario.length === 0) {
        console.log("No hay productos registrados.");
        return;
    }
    
    console.log("ID | NOMBRE | PRECIO | CANTIDAD");
    console.log("-".repeat(40));
    
    for (let i = 0; i < inventario.length; i++) {
        const p = inventario[i];
        console.log(p.id + " | " + p.nombre + " | $" + p.precio + " | " + p.cantidad);
    }
}

function agregarProducto() {
    console.log("\n--- AGREGAR PRODUCTO ---");
    
    const nombre = prompt("Nombre del producto: ");
    if (!nombre) {
        console.log("Producto cancelado.");
        return;
    }
    
    const precio = parseFloat(prompt("Precio del producto: "));
    if (isNaN(precio) || precio < 0) {
        console.log("Precio invalido.");
        return;
    }
    
    const cantidad = parseInt(prompt("Cantidad en inventario: "));
    if (isNaN(cantidad) || cantidad < 0) {
        console.log("Cantidad invalida.");
        return;
    }
    
    const nuevoProducto: Producto = {
        id: nextId++,
        nombre: nombre,
        precio: precio,
        cantidad: cantidad
    };
    
    inventario.push(nuevoProducto);
    console.log("\nProducto agregado correctamente.");
    console.log("ID: " + nuevoProducto.id);
    console.log("Nombre: " + nuevoProducto.nombre);
    console.log("Precio: $" + nuevoProducto.precio);
    console.log("Cantidad: " + nuevoProducto.cantidad);
}

function eliminarProducto() {
    console.log("\n--- ELIMINAR PRODUCTO ---");
    
    if (inventario.length === 0) {
        console.log("No hay productos para eliminar.");
        return;
    }
    
    mostrarInventario();
    
    const id = parseInt(prompt("\nIngrese el ID del producto a eliminar: "));
    if (isNaN(id)) {
        console.log("ID invalido.");
        return;
    }
    
    let encontrado = false;
    for (let i = 0; i < inventario.length; i++) {
        if (inventario[i].id === id) {
            console.log("Producto eliminado: " + inventario[i].nombre);
            inventario.splice(i, 1);
            encontrado = true;
            break;
        }
    }
    
    if (!encontrado) {
        console.log("No se encontro un producto con el ID " + id);
    }
}

function main() {
    console.log("\n" + "=".repeat(50));
    console.log("BIENVENIDO AL SISTEMA DE VENTAS");
    console.log("=".repeat(50));
    
    let running = true;
    
    while (running) {
        mostrarMenu();
        const opcion = prompt("Seleccione una opcion: ");
        
        if (opcion === "1") {
            calcularCompra();
        } else if (opcion === "2") {
            mostrarInventario();
        } else if (opcion === "3") {
            agregarProducto();
        } else if (opcion === "4") {
            eliminarProducto();
        } else if (opcion === "5") {
            console.log("\nGracias por usar el sistema.");
            running = false;
        } else {
            console.log("\nOpcion invalida.");
        }
    }
}

main();