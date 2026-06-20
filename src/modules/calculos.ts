export function calcularSubtotal(precios: number[]): number {
    let subtotal = 0;
    for (let i = 0; i < precios.length; i++) {
        subtotal += precios[i];
    }
    return subtotal;
}

export function calcularIVA(subtotal: number, tasaIVA: number): number {
    return subtotal * (tasaIVA / 100);
}

export function calcularTotal(subtotal: number, iva: number): number {
    return subtotal + iva;
}

export function calcularTodo(precios: number[], tasaIVA: number): {
    subtotal: number;
    iva: number;
    total: number;
} {
    const subtotal = calcularSubtotal(precios);
    const iva = calcularIVA(subtotal, tasaIVA);
    const total = calcularTotal(subtotal, iva);
    
    return {
        subtotal,
        iva,
        total
    };
}