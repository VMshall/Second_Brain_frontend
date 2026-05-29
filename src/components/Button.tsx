export interface ButtonProp {
    variant: "primary" | "Secondary" ;
    size: "sm" | "md" | "lg";
    text: String;
    startIcon?: any;
    endIcon?: any;
    OnClick?: () => void;
}

export const Button = () => {
    return <button></button>
}


<Button variant="primary"  size="md" text="something here" ></Button> 