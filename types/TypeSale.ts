export interface TypeSale {
    source_file:   string;
    mes:           string;
    reference:     Reference;
    resumen:       Resumen;
    nuevos:        Nuevos;
    usados:        Usados;
    marcas_chinas: MarcasChinas;
    regiones:      Regiones;
}

export interface MarcasChinas {
    top: Top[];
}

export interface Top {
    marca:      string;
    total_2025: number;
}

export interface Nuevos {
    livianos_medianos: number;
    total_nuevos:      number;
    camiones:          number;
    por_tipo:          PorTipo;
    top_marcas:        TopMarca[];
}

export interface PorTipo {
    pasajeros:   number;
    suv:         number;
    camionetas:  number;
    comerciales: number;
}

export interface TopMarca {
    marca:    string;
    unidades: number;
}

export interface Reference {
    year:  number;
    total: number;
}

export interface Regiones {
    primeras_inscripciones: PrimerasInscripcione[];
}

export interface PrimerasInscripcione {
    region:        string;
    primeras_2025: number;
    primeras_2024: number;
}

export interface Resumen {
}

export interface Usados {
    por_tipo:   PorTipo;
    top_marcas: TopMarca[];
}
