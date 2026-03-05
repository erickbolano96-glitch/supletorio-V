import { FlatList, Text, View } from "react-native";

const products = [
    {
        name: 'mouse',
        price: 50,
    },
    {
        name:'laptop',
        price: 1500
    },
    {
        name:'teclado',
        price: 80
    },
    {
        name: 'monitor',
        price: 120
    },
    
];
 export default function Productos(){
    let total = 0;
    products.forEach(item => total += item.price);

    return(
        <View style= {{padding:20 }}>
            <FlatList data={products} keyExtractor={(item, index) => index.toString()}
            renderItem={({item}) => (<Text>
                {item.name} - ${item.price}
            </Text>)} />
            <Text style={{marginTop: 20, fontSize: 18}}>
                Total a Pagar: ${total}
            </Text>
        </View>
    
    )
 }