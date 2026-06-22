package com.food.dto;

public class CartItemDto {
	private int id;
    private String name;
    private double price;
    private int qty;
    private String image;

    // getters & setters
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public int getQty() {
        return qty;
    }

    public void setQty(int qty) {
        this.qty = qty;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

	@Override
	public String toString() {
		return "CartItemDto [id=" + id + ", name=" + name + ", price=" + price + ", qty=" + qty + ", image=" + image
				+ "]";
	}
    
    
}
