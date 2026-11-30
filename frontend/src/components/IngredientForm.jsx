import React, { useState } from "react";
import { KNOWN_UNITS } from "../constants/units";

const IngredientForm = ({ ingredients, onAddIngredient, onEditIngredient, onRemoveIngredient }) => {
  // Is the inline form showing?
  const [isFormOpen, setIsFormOpen] = useState(false);

  // null = adding a new ingredient, 0/1/2... = editing the ingredient at that index
  const [editingIndex, setEditingIndex] = useState(null);

  // What's currently typed into the form
  const [quantity, setQuantity] = useState(null);
  const [unit, setUnit] = useState(null);
  const [name, setName] = useState("");

  // Error message shown under the name input
  const [nameError, setNameError] = useState("");

  // Turns an ingredient object into display text, e.g. "2 cup flour"
  const formatIngredient = (ingredient) => {
    const parts = [ingredient.quantity, ingredient.unit, ingredient.name];
    return parts.filter((part) => part !== null && part !== "").join(" ");
  };

  // "+ Add Ingredient" clicked: open an empty form in "adding" mode
  const handleAddClick = () => {
    setIsFormOpen(true);
    setEditingIndex(null);
    setQuantity(null);
    setUnit(null);
    setName("");
    setNameError("");
  };

  // Edit clicked: open the form, prefilled with that ingredient
  const handleEditClick = (index) => {
    setIsFormOpen(true);
    setEditingIndex(index);
    setQuantity(ingredients[index].quantity);
    setUnit(ingredients[index].unit);
    setName(ingredients[index].name);
    setNameError("");
  };

  // Remove clicked: close the form, then tell the parent to delete it
  const handleRemoveClick = (index) => {
    setIsFormOpen(false);
    onRemoveIngredient(index);
  };

  // Cancel clicked: hide the form
  const handleCancel = () => {
    setIsFormOpen(false);
    setNameError("");
  };

  // Save clicked: validate, then hand the ingredient to the parent
  const handleSave = () => {
    if (name.trim() === "") {
      setNameError("Ingredient name is required");
      return;
    }

    const ingredient = { quantity, unit, name: name.trim() };

    if (editingIndex === null) {
      onAddIngredient(ingredient);
      // Keep the form open but cleared, ready for the next ingredient
      setQuantity(null);
      setUnit(null);
      setName("");
    } else {
      onEditIngredient(editingIndex, ingredient);
      setIsFormOpen(false);
    }
  };

  // The form card, defined once so we can show it in two places
  const renderForm = () => (
    <div className="card bg-base-100 border border-primary">
      <div className="card-body p-4">
        {/* Quantity input */}
        <input
          type="number"
          className="input input-bordered w-full"
          placeholder="Quantity (optional)"
          min={0}
          step="any"
          value={quantity ?? ""}
          onChange={(e) => setQuantity(e.target.value === "" ? null : Number(e.target.value))}
        />

        {/* Unit dropdown */}
        <select
          className="select select-bordered w-full"
          value={unit ?? ""}
          onChange={(e) => setUnit(e.target.value === "" ? null : e.target.value)}
        >
          <option value="">No unit</option>
          {KNOWN_UNITS.map((u) => (
            <option key={u} value={u}>{u}</option>
          ))}
        </select>

        {/* Name input */}
        <input
          type="text"
          className={`input input-bordered w-full ${nameError ? "input-error" : ""}`}
          placeholder="e.g. flour"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setNameError("");
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleSave();
            }
          }}
          required
        />
        {nameError && <p className="text-error text-sm">{nameError}</p>}

        <div className="flex gap-2 justify-end">
          <button type="button" className="btn btn-sm btn-ghost" onClick={handleCancel}>
            Cancel
          </button>
          <button type="button" className="btn btn-sm btn-primary" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <label className="block font-medium text-lg mb-3">Ingredients</label>

      {/* The list: each item is either its card, or the form if it's being edited */}
      <div className="space-y-2 mb-4">
        {ingredients.map((ingredient, index) => {
          // this item is being edited, so show the form in its place
          if (isFormOpen && editingIndex === index) {
            return <div key={index}>{renderForm()}</div>;
          }

          return (
            <div key={index} className="card bg-base-100 border border-base-300">
              <div className="card-body p-4 flex-row justify-between items-center">
                <p>{formatIngredient(ingredient)}</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    onClick={() => handleEditClick(index)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost text-error"
                    onClick={() => handleRemoveClick(index)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* The add button, only when the form is closed */}
      {!isFormOpen && (
        <button type="button" className="btn btn-outline w-full" onClick={handleAddClick}>
          + Add Ingredient
        </button>
      )}

      {/* the form at the bottom is now only for adding a new one */}
      {isFormOpen && editingIndex === null && renderForm()}
    </div>
  );
};

export default IngredientForm;