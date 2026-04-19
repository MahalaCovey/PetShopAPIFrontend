CREATE DATABASE pet_shop_db;
USE pet_shop_db;

CREATE TABLE general_pet(
general_pet_id INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
species VARCHAR(255) UNIQUE NOT NULL,
price DOUBLE NOT NULL,
in_use BOOLEAN DEFAULT TRUE NOT NULL
);

INSERT INTO general_pet(species, price) VALUES ("Cat", 50.99),
												("Mouse", 7.50),
												("Hamster", 12.00),
												("Lovebird", 15.99),
												("Leopard Gecko", 29.99);
												
CREATE TABLE specific_pet(
	specific_pet_id INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
    name VARCHAR(255) NOT NULL,
    description VARCHAR(1000) NOT NULL,
    sex VARCHAR(1) NOT NULL, 
    in_use BOOLEAN DEFAULT TRUE NOT NULL,
    general_pet_id INT NOT NULL,
    CONSTRAINT fk_general_pet_id FOREIGN KEY(general_pet_id) REFERENCES general_pet(general_pet_id) ON DELETE CASCADE
);

INSERT INTO specific_pet(general_pet_id, name, description, sex) VALUES (1, "Mr. Whiskers", "Mr. Whiskers loves to bask in the sunshine.", "M"),
																		(1, "Bubba", "Bubba enjoys warm hugs and cuddles", "M"),
																		(1, "Silver", "Silver likes to take long naps.", "F"),
																		(1, "Mr. Mittens", "Mr. Mittens is a cutie.", "M"),
																		(1, "Theodore", "Theodore enjoys scratching his scratching post", "M"),
																		(1, "Stinker", "Stinker adores warm baths!", "M"),
																		(1, "Dorothy", "Dorothy loves to chase her laser around.", "F"),
																		(2, "Mickey", "Mickey loves to crawl through tunnels.", "M"),
																		(2, "Minnie", "Minnie likes playing with Mickey.", "F"),
																		(2, "Herbert", "Herbert loves to run around his enclosure.", "M"),
																		(2, "Gayle", "Gayle loves to eat noodles.", "F"),
																		(2, "Buddy", "Buddy is very particular about his fur.", "M"),
																	    (3, "Hammy", "Hammy enjoys chewing on wood chews.", "M"),
																	    (3, "Hammy 2", "Hammy 2 was in the same litter as Hammy", "M"),
																	    (3, "Felix", "Felix loves to run in his ball.", "M"),
																	    (3, "Remy", "Remy loves to cook noodles for Gayle.", "M"),
																    	(4, "Perry", "Perry loves to learn new words!", "M"),
																    	(4, "Pumpkin", "Pumpkin loves to comb through his orange feathers.", "M"),
																    	(4, "Sweeet Heart", "Sweet Heart loves to snuggle against a warm hand.", "F"),
																    	(5, "Art", "Art is a very colorful fellow.", "M"),
																		(5, "Grace", "Grace enjoys basking under her heat lamp.", "F"),
																		(5, "Lilly", "Lilly loves to take naps.", "F");
