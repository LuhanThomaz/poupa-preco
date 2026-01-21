import { View, Text, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { Controller, useFormContext } from "react-hook-form";

type Option = {
    label: string;
    value: string | number;
};

type Props = {
    name: string;
    label?: string;
    options: Option[];
};

export default function SelectInput({ name, label, options }: Props) {
    const { control } = useFormContext();

    return (
        <View style={styles.container}>
        {label && <Text style={styles.label}>{label}</Text>}

        <Controller
            control={control}
            name={name}
            render={({ field: { onChange, value } }) => (
            <View style={styles.pickerWrapper}>
                <Picker
                selectedValue={value}
                onValueChange={(itemValue) => onChange(itemValue)}
                >
                <Picker.Item label="Selecione..." value={undefined} />
                {options.map((option) => (
                    <Picker.Item
                    key={option.value}
                    label={option.label}
                    value={option.value}
                    />
                ))}
                </Picker>
            </View>
            )}
        />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    label: {
        marginBottom: 6,
        fontWeight: "500",
    },
    pickerWrapper: {
        borderWidth: 1,
        borderRadius: 6,
        borderColor: "#ccc",
        overflow: "hidden",
    },
});

