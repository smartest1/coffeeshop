import { MenuCategory } from "@/sections/MenuSection/components/MenuCategory";

export const MobileMenuLayout = () => {
  return (
    <div className="relative box-border caret-transparent block flex-wrap h-[3903px] -mt-10 -mx-5 md:hidden md:h-0">
      <MenuCategory
        categoryName="Our Special"
        items={[
          {
            name: "Jordanian Mansaf",
            price: "$27.99",
          },
        ]}
        containerVariant="top-0"
        titleVariant="before:min-h-[auto] before:min-w-[auto] before:md:min-h-0 before:md:min-w-0 after:min-h-[auto] after:min-w-[auto] after:md:min-h-0 after:md:min-w-0"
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
        containerVariant="translate-y-[190.594px] top-0 md:transform-none"
        titleVariant="before:min-h-[auto] before:min-w-[auto] before:md:min-h-0 before:md:min-w-0 after:min-h-[auto] after:min-w-[auto] after:md:min-h-0 after:md:min-w-0"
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
        containerVariant="translate-y-[398px] top-0 md:transform-none"
        titleVariant="before:min-h-[auto] before:min-w-[auto] after:min-h-[auto] after:min-w-[auto]"
      />
      <MenuCategory
        categoryName="Sandwiches"
        containerVariant="translate-y-[739.656px] top-0 md:transform-none"
        titleVariant="before:min-h-[auto] before:min-w-[auto] before:md:min-h-0 before:md:min-w-0 after:min-h-[auto] after:min-w-[auto] after:md:min-h-0 after:md:min-w-0"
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
        categoryName="Arabiat"
        containerVariant="translate-y-[1282.69px] top-0 md:transform-none"
        titleVariant="before:min-h-[auto] before:min-w-[auto] before:md:min-h-0 before:md:min-w-0 after:min-h-[auto] after:min-w-[auto] after:md:min-h-0 after:md:min-w-0"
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
        containerVariant="translate-y-[2228.47px] top-0 md:transform-none"
        titleVariant="before:min-h-[auto] before:min-w-[auto] before:md:min-h-0 before:md:min-w-0 after:min-h-[auto] after:min-w-[auto] after:md:min-h-0 after:md:min-w-0"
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
        categoryName="Fried Tenders"
        containerVariant="translate-y-[2637.25px] top-0 md:transform-none"
        titleVariant="before:min-h-[auto] before:min-w-[auto] after:min-h-[auto] after:min-w-[auto] before:md:min-h-0 before:md:min-w-0 after:md:min-h-0 after:md:min-w-0"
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
      />
      <MenuCategory
        categoryName="Sides"
        items={[
          { name: "French Fries", price: "$3.99", description: "With Ketchup" },
          { name: "White Rice", price: "$4.99", description: "Steamed" },
        ]}
        containerVariant="translate-y-[3046.03px] top-0 md:transform-none"
        titleVariant="before:min-h-[auto] before:min-w-[auto] before:md:min-h-0 before:md:min-w-0 after:min-h-[auto] after:min-w-[auto] after:md:min-h-0 after:md:min-w-0"
      />
      <MenuCategory
        categoryName="Home-Made Sweets"
        items={[
          { name: "Dahdah", price: "$4.99" },
          { name: "Muhalabiya", price: "$5.99" },
          { name: "Rice Pudding", price: "$5.99" },
        ]}
        containerVariant="translate-y-[3320.56px] top-0 md:transform-none"
        titleVariant="before:min-h-[auto] before:min-w-[auto] before:md:min-h-0 before:md:min-w-0 after:min-h-[auto] after:min-w-[auto] after:md:min-h-0 after:md:min-w-0"
      />
      <MenuCategory
        categoryName="Beverages"
        items={[
          { name: "Soda", price: "$2.49" },
          { name: "Bottled Water", price: "$1.49" },
          { name: "Hilwas Lemonade", price: "$4.99" },
        ]}
        containerVariant="translate-y-[3611.78px] top-0 md:transform-none"
        titleVariant="before:min-h-[auto] before:min-w-[auto] after:min-h-[auto] after:min-w-[auto]"
      />
    </div>
  );
};
