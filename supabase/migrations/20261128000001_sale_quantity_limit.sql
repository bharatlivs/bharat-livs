-- 1. Add Unique Constraint to prevent multi-row bypass per product
ALTER TABLE public.order_items 
ADD CONSTRAINT unique_order_product UNIQUE (order_id, product_id);

-- 2. Enhanced Trigger Function with aggregate validation & transaction locking
CREATE OR REPLACE FUNCTION check_sale_quantity_limit()
RETURNS TRIGGER AS $$
DECLARE
    is_sale BOOLEAN;
    current_total_quantity INTEGER;
BEGIN
    -- Explicitly lock the order row to prevent concurrent bypass attempts
    PERFORM id FROM public.orders WHERE id = NEW.order_id FOR UPDATE;

    -- Check if the product is a sale item
    SELECT is_special_offer INTO is_sale FROM public.products WHERE id = NEW.product_id;
    
    IF is_sale THEN
        -- Calculate total quantity for this product in this order excluding the current row (if UPDATE)
        SELECT COALESCE(SUM(quantity), 0) INTO current_total_quantity 
        FROM public.order_items 
        WHERE order_id = NEW.order_id 
        AND product_id = NEW.product_id
        AND id != NEW.id;

        IF (current_total_quantity + NEW.quantity) > 2 THEN
            RAISE EXCEPTION 'Limited offer: Maximum 2 units per order for sale products.';
        END IF;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 3. Bind the trigger to enforce the rule before insert or update
DROP TRIGGER IF EXISTS enforce_sale_quantity_limit ON public.order_items;
CREATE TRIGGER enforce_sale_quantity_limit
BEFORE INSERT OR UPDATE ON public.order_items
FOR EACH ROW
EXECUTE FUNCTION check_sale_quantity_limit();
