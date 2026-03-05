// screen3.tsx

import { View, Text, TextInput, Button } from 'react-native';
import { useState } from 'react';

export default function Formulario() {

    const [precio, setPrecio] = useState('');
    const [cantidad, setCantidad] = useState('');
    const [total, setTotal] = useState(0);

    const calcular = () => {
        const resultado = Number(precio) * Number(cantidad);
        setTotal(resultado);
    };

    return (
        <View style={{ padding: 20 }}>
            <Text>Precio:</Text>
            <TextInput
                style={{ borderWidth: 1, marginBottom: 10 }}
                keyboardType="numeric"
                value={precio}
                onChangeText={setPrecio}
            />
        <Text>Cantidad:</Text>
        <TextInput
            style={{ borderWidth: 1, marginBottom: 10 }}
            keyboardType="numeric"
            value={cantidad}
                onChangeText={setCantidad}
            />

            <Button title="Calcular Total" onPress={calcular} />

            <Text style={{ marginTop: 20, fontSize: 18 }}>
                Total a cancelar: ${total}
            </Text>

        </View>
    );
}