import React from "react";
import { useForm } from "react-hook-form";
import styles from "./DynamicForm.module.css";

function DynamicForm() {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm();

    const firstField = watch("firstField");

    const onSubmit = (data) => {
        console.log("Данные формы:", data);
        alert("Форма отправлена!");
    };

    const isFirstFieldValid = firstField && firstField.length > 5;

    return (
        <div className={styles.container}>
            <form onSubmit={handleSubmit(onSubmit)}>

                <label>First Field</label>

                <input
                    type="text"
                    {...register("firstField", {
                        required: "First field is required",
                        minLength: {
                            value: 6,
                            message: "Minimum 6 symbols",
                        },
                    })}
                />

                {errors.firstField && (
                    <p className={styles.error}>
                        {errors.firstField.message}
                    </p>
                )}

                {isFirstFieldValid && (
                    <>
                        <label>Second Field</label>

                        <input
                            type="text"
                            {...register("secondField", {
                                required: "Second field is required",
                            })}
                        />

                        {errors.secondField && (
                            <p className={styles.error}>
                                {errors.secondField.message}
                            </p>
                        )}
                    </>
                )}

                <button type="submit">
                    Submit
                </button>

            </form>
        </div>
    );
}

export default DynamicForm;