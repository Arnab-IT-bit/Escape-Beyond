const { json } = require('node:stream/consumers')
const Hotel = require('../../models/HotelModels/hodel.models')
const fs = require("fs");
const path = require("path");
const sharp = require('sharp')
const geocodeAddress = require('../../utils/geocodeAddress')
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.createHotel = async (req, res) => {
    try {

        // use sharp to reduce file size
        const imageUrls = [];
        console.log(req.files);
        for (const file of req.files) {

            const fileName =
                `${Date.now()}-${file.originalname.replace(/\s+/g, "-")}`;

            const outputPath = path.join(
                __dirname,
                "../../uploads/hotels",
                fileName
            );

            await sharp(file.buffer)
                .resize({
                    width: 1200,
                    withoutEnlargement: true
                })
                .jpeg({
                    quality: 80
                })
                .toFile(outputPath);

            imageUrls.push(`/uploads/hotels/${fileName}`);
        }

        const { address, city, ...rest } = req.body;
        const fullAddress = `${address}, ${city}`;
        const coordinates = await geocodeAddress(fullAddress);
        
        const hotels = await Hotel.create({...rest, images: imageUrls, location: {address,city,coordinates}})
        return res.status(201).json({
            message: "Successfully created",
            hotels
        })
        
    } catch (error) {
            console.log(error);
            res.status(500).json({
                success: false,
                message: error.message,
                stack: error.stack
            });

    }
}


/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.getAllHotels = async (req, res) => {
    try {
        const hotels = await Hotel.find().sort({createdAt: -1});
        return res.status(200).json({
            message: "Sucessfull",
            hotels
        })
    } catch (error) {
        return res.status(500).json({
            message : error.message
        })
    }
}

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.getSingleHotel = async (req, res) => {
    try {
        const hotel = await Hotel.findById(req.params.id);
        if(!hotel) {return res.status(404).json({message : "Error : Not found"})}
        return res.status(200).json({
            message : "SucessFull",
            hotel
        })
    } catch (error) {
        return res.status(500).json({
            message : error.message
        })
    }
}

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.updateHotel = async (req, res) => {

    try {



        const hotel = await Hotel.findById(req.params.id)
        if(!hotel) {
            
            return res.status(404).json({
                message : "Hotel not found",
            })
        }

        // remove selected image functionality
        let removedImages = [];
        if(req.body.removedImages) {
            removedImages = JSON.parse(req.body.removedImages);
        }

        /* remaining old images */

        let updatedImages = hotel.images.filter(
            (image) => !removedImages.includes(image)
        );

        /* Delete images from the disk */
        removedImages.forEach((image) => {
            const filePath = path.join(
                    process.cwd(),
                    image
                );

            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        });

        /* add newly uploaded image */
        if (req.files && req.files.length > 0) {

    const newImages = [];

    for (const file of req.files) {

        const fileName =
            `${Date.now()}-${file.originalname
                .replace(/\s+/g, "-")
                .replace(/[()]/g, "")}`;

        const outputPath = path.resolve(
            "uploads",
            "hotels",
            fileName
        );

        await sharp(file.buffer)
            .resize({
                width: 1200,
                withoutEnlargement: true
            })
            .jpeg({
                quality: 80
            })
            .toFile(outputPath);

        newImages.push(
            `/uploads/hotels/${fileName}`
        );
    }

    updatedImages = [
        ...updatedImages,
        ...newImages
    ];
}

const {
    removedImages: _,
    
    ...hotelData
} = req.body;
const updateData = {
    ...hotelData,
    
    images: updatedImages
};

console.log("Update Data:", updateData);

        const updatedHotel =
            await Hotel.findByIdAndUpdate(
                req.params.id,
                updateData,
                {
                    new: true,
                    runValidators: true
                }
            );
            console.log("Updated Hotel:", updatedHotel);

        return res.status(200).json({
            message:
                "Hotel updated successfully",
            hotel: updatedHotel
        });


        
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message : error.message
        })
    }
}

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */

exports.deleteHotel = async (req, res) => {
    try {
        const hotel = await Hotel.findByIdAndDelete(req.params.id)
        if (!hotel) {
            return res.status(404).json({
                message: "Hotel not found"
            });
        }
        return res.status(201).json({
            message: "Sucessfully deleted",
        })
    } catch (error) {
        return res.status(500).json({
            message : error.message
        })
    }
}