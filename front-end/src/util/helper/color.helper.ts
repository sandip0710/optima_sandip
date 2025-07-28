export const getStockColor = (value: number) => {
    if (value === 0) return 'bg-black text-white';
    if (value <= 1000) return 'bg-red-500 text-white';
    if (value <= 100000) return 'bg-yellow-400 text-black';
    return 'bg-green-500 text-white';
};

export const getStockColorCode = (value: number): string => {
    if (value === 0) return 'FF000000';         
    if (value <= 1000) return 'FFEF4444';       
    if (value <= 100000) return 'FFFACC15';     
    return 'FF22C55E';                          
};