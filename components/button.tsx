import React from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableOpacityProps,
} from 'react-native';

type Variant = 'default' | 'dark' | 'danger';

type ButtonProps = {
  title: string;
  variant?: Variant;
} & TouchableOpacityProps;

const Button = ({ title, variant = 'default', ...props }: ButtonProps) => {
    const getVariantStyle = () => {
        switch (variant) {
        case 'dark':
            return styles.buttonDark;
        case 'danger':
            return styles.buttonDanger;
        case 'default':
        default:
            return styles.buttonDefault;
        }
    };

    return (
        <TouchableOpacity
            style={[
                styles.button,
                getVariantStyle(),
                props.disabled && styles.buttonDisabled,
            ]}
            {...props}
        >
            <Text style={styles.buttonText}>{title}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        height: 48,
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 16,
    },
    buttonDefault: {
        backgroundColor: "#007AFF",
    },
    buttonDark: {
        backgroundColor: "#000000",
    },
    buttonDanger: {
        backgroundColor: "#FF3B30", 
    },
    buttonDisabled: {
        opacity: 0.5,
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
});

export { Button };
