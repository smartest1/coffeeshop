import { MenuCategory } from "@/sections/MenuSection/components/MenuCategory";

export const DesktopMenuLayout = () => {
  return (
    <div className="relative box-border caret-transparent hidden flex-wrap h-0 -mt-10 -mx-5 md:block md:h-[2122px]">
      <MenuCategory
        categoryName="Our Special"
        items={[
          {
            name: "Jordanian Mansaf",
            price: "$27.99",
          },
        ]}
        containerVariant="top-0"
        titleVariant=""
      />
      <MenuCategory
        categoryName="Soup"
        items={[
          {
            name: "Lentil Soup",
            price: "$5.49",
            description: "Served with lemon slice and crackers",
          },
        ]}
        containerVariant="transform-none top-[204.391px] md:translate-x-[538px] md:translate-y-[-204.391px]"
        titleVariant="before:min-h-0 before:min-w-0 before:md:min-h-[auto] before:md:min-w-[auto] after:min-h-0 after:min-w-0 after:md:min-h-[auto] after:md:min-w-[auto]"
      />
      <MenuCategory
        categoryName="Arabiat"
        containerVariant="transform-none top-[425.594px] md:translate-y-[-221.203px]"
        titleVariant="before:min-h-0 before:min-w-0 before:md:min-h-[auto] before:md:min-w-[auto] after:min-h-0 after:min-w-0 after:md:min-h-[auto] after:md:min-w-[auto]"
        items={[
          {
            name: "Hummus Regular",
            price: "$6.99",
            description: "Chick Peas with Tahina and Lemon",
          },
          {
            name: "Hummus Large",
            price: "$8.99",
            description: "Chick Peas with Tahina and Lemon",
          },
          {
            name: "Mutabel Regular",
            price: "$6.99",
            description: "Eggplant with Tahina and Lemon",
          },
          {
            name: "Mutabel Large",
            price: "$8.99",
            description: "Eggplant with Tahina and Lemon",
          },
          {
            name: "Falafel 6 Pcs",
            price: "$3.99",
            description: "With Tahina Sauce",
          },
          {
            name: "Stuffed Falafel 3 Pcs",
            price: "$4.99",
            description: "With Onion and Summak",
          },
          {
            name: "Ful Modames Regular",
            price: "$6.99",
            description: "Eggplant with Tahina and Lemon",
          },
          {
            name: "Ful Modames Large",
            price: "$8.99",
            description: "Eggplant with Tahina and Lemon",
          },
          {
            name: "Mosabaha Regular",
            price: "$6.99",
            description: "Chick Peas with Tahina and Lemon",
          },
          {
            name: "Mosabaha Large",
            price: "$8.99",
            description: "Chick Peas with Tahina and Lemon",
          },
          {
            name: "Hummus Shawarma Plate",
            price: "$15.99",
            description: "Rice with your choice of Chicken or meat shawarma",
          },
          {
            name: "Rice Shawarma Plate",
            price: "$15.99",
            description: "Rice with your choice of Chicken or meat shawarma",
          },
        ]}
      />
      <MenuCategory
        categoryName="Fried Chicken"
        containerVariant="transform-none top-[1443.95px] md:translate-x-[538px] md:translate-y-[-1222.75px]"
        titleVariant="before:min-h-0 before:min-w-0 before:md:min-h-[auto] before:md:min-w-[auto] after:min-h-0 after:min-w-0 after:md:min-h-[auto] after:md:min-w-[auto]"
        items={[
          {
            name: "2 Pcs Fried Chicken",
            price: "$8.99",
            description: "Served with Potato and Bun",
          },
          {
            name: "3 Pcs Fried Chicken",
            price: "$11.99",
            description: "Served with Potato and Bun",
          },
          {
            name: "4 Pcs Fried Chicken",
            price: "$14.99",
            description: "Served with Potato and Bun",
          },
          {
            name: "8 Pcs Fried Chicken",
            price: "$26.99",
            description: "Served with Potato and Bun",
          },
        ]}
      />
      <MenuCategory
        categoryName="Salads"
        items={[
          {
            name: "Fattoush",
            price: "$6.99",
            description: "Cucumber, Tomato, Lettuce, Mint, Olive oil",
          },
          {
            name: "Tabouleh",
            price: "$6.99",
            description: "Parsley, Tomato, Lemon and Burghul",
          },
          {
            name: "Cucumber Yogurt",
            price: "$6.99",
            description: "With Dry Mint",
          },
        ]}
        containerVariant="transform-none top-[1882.56px] md:translate-x-[538px] md:translate-y-[-1222.75px]"
        titleVariant="before:min-h-0 before:min-w-0 before:md:min-h-[auto] before:md:min-w-[auto] after:min-h-0 after:min-w-0 after:md:min-h-[auto] after:md:min-w-[auto]"
      />
      <MenuCategory
        categoryName="Fried Tenders"
        items={[
          {
            name: "2 Pcs Fried Chicken Tenders",
            price: "$7.99",
            description: "Served with Potato and Bun",
          },
          {
            name: "3 Pcs Fried Chicken Tenders",
            price: "$9.99",
            description: "Served with Potato and Bun",
          },
          {
            name: "4 Pcs Fried Chicken Tenders",
            price: "$11.99",
            description: "Served with Potato and Bun",
          },
          {
            name: "8 Pcs Fried Chicken Tenders",
            price: "$22.99",
            description: "Served with Potato and Bun",
          },
        ]}
        containerVariant="transform-none top-[2248.7px] md:translate-x-[538px] md:translate-y-[-1222.75px]"
        titleVariant="before:min-h-0 before:min-w-0 before:md:min-h-[auto] before:md:min-w-[auto] after:min-h-0 after:min-w-0 after:md:min-h-[auto] after:md:min-w-[auto]"
      />
      <MenuCategory
        categoryName="Sandwiches"
        containerVariant="transform-none top-[2687.31px] md:translate-y-[-1464.56px]"
        titleVariant="before:min-h-0 before:min-w-0 before:md:min-h-[auto] before:md:min-w-[auto] after:min-h-0 after:min-w-0 after:md:min-h-[auto] after:md:min-w-[auto]"
        items={[
          {
            name: "Falafel Original",
            price: "$6.99",
            description: "In Arabic Bread with Tahina Salad",
          },
          {
            name: "Falafel Saj",
            price: "$7.99",
            description: "In Saj Bread with Tahina Salad",
          },
          {
            name: "Chicken Fajita",
            price: "$9.99",
            description: "With Capsicum, Onion, Sweet Corn and Cheese",
          },
          {
            name: "Chicken Fillet",
            price: "$8.99",
            description: "With Lettuce, Tomato and Pickles",
          },
          {
            name: "Meat Shawarma",
            price: "$8.99",
            description: "With Onion, Sumak, Tomato and Tahina Sauce",
          },
          {
            name: "Chicken Shawarma",
            price: "$8.99",
            description: "With Garlic Sauce, Patato and Pickles",
          },
        ]}
      />
      <MenuCategory
        categoryName="Sides"
        items={[
          { name: "French Fries", price: "$3.99", description: "With Ketchup" },
          { name: "White Rice", price: "$4.99", description: "Steamed" },
        ]}
        containerVariant="transform-none top-[3270.86px] md:translate-x-[538px] md:translate-y-[-1806.3px]"
        titleVariant="before:min-h-0 before:min-w-0 before:md:min-h-[auto] before:md:min-w-[auto] after:min-h-0 after:min-w-0 after:md:min-h-[auto] after:md:min-w-[auto]"
      />
      <MenuCategory
        categoryName="Home-Made Sweets"
        containerVariant="transform-none top-[3564.53px] md:translate-x-[538px] md:translate-y-[-1806.3px]"
        titleVariant="before:min-h-0 before:min-w-0 before:md:min-h-[auto] before:md:min-w-[auto] after:min-h-0 after:min-w-0 after:md:min-h-[auto] after:md:min-w-[auto]"
        items={[
          { name: "Dahdah", price: "$4.99" },
          { name: "Muhalabiya", price: "$5.99" },
          { name: "Rice Pudding", price: "$5.99" },
        ]}
      />
      <MenuCategory
        categoryName="Beverages"
        items={[
          { name: "Soda", price: "$2.49" },
          { name: "Bottled Water", price: "$1.49" },
          { name: "Hilwas Lemonade", price: "$4.99" },
        ]}
        containerVariant="transform-none top-[3880.23px]"
        titleVariant="before:min-h-0 before:min-w-0 before:md:min-h-[auto] before:md:min-w-[auto] after:min-h-0 after:min-w-0 after:md:min-h-[auto] after:md:min-w-[auto]"
      />
    </div>
  );
};
