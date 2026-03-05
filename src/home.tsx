

import { View, Button } from 'react-native';

export default function Home({navigation}) {

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>

            <Button
                title="Ver Productos"
                onPress={() => navigation.navigate('Productos')}
            />
            
            <View style={{ height: 20 }} />
            <Button
                title="Ir al Formulario"
                onPress={() => navigation.navigate('Formulario')}
            />

        </View>
    );
}