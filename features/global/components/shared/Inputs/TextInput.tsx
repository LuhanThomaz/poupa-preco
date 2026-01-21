import useStyles from "@/features/global/hooks/use-styles";
import { Controller, useFormContext } from "react-hook-form";
import { TextInput as ReactTextInput, StyleSheet, Text, View } from "react-native";

type Props = {
    name: string;
    label?: string;
};

export default function TextInput({ name, label }: Props) {
    const { control } = useFormContext();
    const { styles: defaultStyles  } = useStyles()

    return (
        <View style={styles.container}>
        {label && 
            <Text style={defaultStyles.label}>
                {label}
            </Text>
        }

        <Controller
            control={control}
            name={name}
            render={({ field: { onChange, value } }) => (
            <View style={styles.wrapper}>
                <ReactTextInput
                value={value}
                onChangeText={onChange}
                style={defaultStyles.input}
                />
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
    wrapper: {
        borderWidth: 1,
        borderRadius: 6,
        borderColor: "#ccc",
        overflow: "hidden",
    },
});

