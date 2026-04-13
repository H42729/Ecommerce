import { FormControl, IconButton, InputLabel, MenuItem, Select, Stack, Typography, useMediaQuery, useTheme } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProductsAsync, resetProductFetchStatus, selectProductFetchStatus, selectProductIsFilterOpen, selectProductTotalResults, selectProducts, toggleFilters } from '../ProductSlice'
import { ProductCard } from './ProductCard'
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import AddIcon from '@mui/icons-material/Add';
import { selectBrands } from '../../brands/BrandSlice'
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { selectCategories } from '../../categories/CategoriesSlice'
import Pagination from '@mui/material/Pagination';
import { v4 as uuidv4 } from 'uuid';
import { ITEMS_PER_PAGE } from '../../../constants'
import { createWishlistItemAsync, deleteWishlistItemByIdAsync, resetWishlistItemAddStatus, resetWishlistItemDeleteStatus, selectWishlistItemAddStatus, selectWishlistItemDeleteStatus, selectWishlistItems } from '../../wishlist/WishlistSlice'
import { selectLoggedInUser } from '../../auth/AuthSlice'
import { toast } from 'react-toastify'
import { banner1, banner2, banner3, banner4, loadingAnimation } from '../../../assets'
import { resetCartItemAddStatus, selectCartItemAddStatus } from '../../cart/CartSlice'
import { motion } from 'framer-motion'
import { ProductBanner } from './ProductBanner'
import ClearIcon from '@mui/icons-material/Clear';
import Lottie from 'lottie-react';
import { Box } from '@mui/material';
import { useRef } from "react";





const sortOptions = [
    { name: "Price: low to high", sort: "price", order: "asc" },
    { name: "Price: high to low", sort: "price", order: "desc" },
]


const bannerImages = [banner1, banner3, banner2, banner4]

export const ProductList = () => {
    const [filters, setFilters] = useState({ brand: [] },{ category: [] })
    const [page, setPage] = useState(1);
    const [sort, setSort] = useState(null)
    const theme = useTheme()
    const uuidMapRef = useRef(new Map());

    const is1200 = useMediaQuery(theme.breakpoints.down(1200))
    const is800 = useMediaQuery(theme.breakpoints.down(800))
    const is700 = useMediaQuery(theme.breakpoints.down(700))
    const is600 = useMediaQuery(theme.breakpoints.down(600))
    const is500 = useMediaQuery(theme.breakpoints.down(500))
  

    const brands = useSelector(selectBrands)
    const categories = useSelector(selectCategories)
    const products = useSelector(selectProducts)
    const totalResults = useSelector(selectProductTotalResults)
    const loggedInUser = useSelector(selectLoggedInUser)

    const productFetchStatus = useSelector(selectProductFetchStatus)

    const wishlistItems = useSelector(selectWishlistItems)
    const wishlistItemAddStatus = useSelector(selectWishlistItemAddStatus)
    const wishlistItemDeleteStatus = useSelector(selectWishlistItemDeleteStatus)

    const cartItemAddStatus = useSelector(selectCartItemAddStatus)

    const isProductFilterOpen = useSelector(selectProductIsFilterOpen)

    const dispatch = useDispatch()
    const handlePageChange = (event, value) => {
        setPage(value);
        console.log(`Current page: ${value}`);
        
      };

    

    // const handleBrandFilters = (e) => {
        
    //     const filterSet = new Set(Array.isArray(filters.brand) ? filters.brand : []);
    
       
    //     if (e && e.target) {
    //         if (e.target.checked) {
    //             filterSet.add(e.target.value);
    //         } else {
    //             filterSet.delete(e.target.value);
    //         }
    //     }
    
       
    //     const filterArray = Array.from(filterSet);
    
       
    //     setFilters((prevFilters) => ({
    //         ...prevFilters,
    //         brand: filterArray,
    //     }));
    // };
    
    

    const handleBrandFilters = (e) => {
        if (!e?.target) return; 
    
        setFilters((prevFilters) => {
            const filterSet = new Set(prevFilters.brand || []);
    
            const value = String(e.target.value);
            e.target.checked ? filterSet.add(value) : filterSet.delete(value);
    
            const updatedBrands = [...filterSet];
    
            console.log("Updated Brands:", updatedBrands); 
    
            return { ...prevFilters, brand: updatedBrands };
        });
    };
    
    
const handleCategoryFilters = (e) => {
       
        if (!filters || !typeof setFilters === 'function') {
          console.error('Missing filters object or setFilters function');
          return;
        }
      
        const filterSet = new Set(filters.category || []); 
        if (e.target.checked) {
          filterSet.add(e.target.value);
        } else {
          filterSet.delete(e.target.value);
        }
      
        const updatedFilters = Array.from(filterSet);
        setFilters({ ...filters, category: updatedFilters });
      
        
      };

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "instant"
        })
    }, [])
   

    useEffect(() => {
        setPage(1)
    }, [totalResults])


    useEffect(() => {
        const finalFilters = { ...filters }

        finalFilters['pagination'] = { page: page, limit: ITEMS_PER_PAGE }
        finalFilters['sort'] = sort

        if (!loggedInUser?.isAdmin) {
            finalFilters['user'] = true
        }

        dispatch(fetchProductsAsync(finalFilters))

    }, [filters, page, sort, dispatch, loggedInUser?.isAdmin])


   


    const handleAddRemoveFromWishlist = (e, productId) => {
        if (!loggedInUser?._id) return; 
    
        const isChecked = e.target.checked;
    
        if (isChecked) {
            const data = { user: loggedInUser._id, product: productId };
            dispatch(createWishlistItemAsync(data));
        } else {
            const wishlistItem = wishlistItems?.find((item) => item.product._id === productId);
    
            if (wishlistItem) {
                dispatch(deleteWishlistItemByIdAsync(wishlistItem._id));
            }
        }
    };
    

    useEffect(() => {
        if (wishlistItemAddStatus === 'fulfilled') {
            toast.success("Product added to wishlist")
        }
        else if (wishlistItemAddStatus === 'rejected') {
            toast.error("Error adding product to wishlist, please try again later")
        }

    }, [wishlistItemAddStatus])

    useEffect(() => {
        if (wishlistItemDeleteStatus === 'fulfilled') {
            toast.success("Product removed from wishlist")
        }
        else if (wishlistItemDeleteStatus === 'rejected') {
            toast.error("Error removing product from wishlist, please try again later")
        }
    }, [wishlistItemDeleteStatus])

    useEffect(() => {
        if (cartItemAddStatus === 'fulfilled') {
            toast.success("Product added to cart")
        }
        else if (cartItemAddStatus === 'rejected') {
            toast.error("Error adding product to cart, please try again later")
        }

    }, [cartItemAddStatus])

    useEffect(() => {
        if (productFetchStatus === 'rejected') {
            toast.error("Error fetching products, please try again later")
        }
    }, [productFetchStatus])

    useEffect(() => {
        return () => {
            dispatch(resetProductFetchStatus())
            dispatch(resetWishlistItemAddStatus())
            dispatch(resetWishlistItemDeleteStatus())
            dispatch(resetCartItemAddStatus())
        }
    }, [dispatch])


    const handleFilterClose = () => {
        dispatch(toggleFilters())
    }

    return (
        <>
            {/* filters side bar */}

            {
                productFetchStatus === 'pending' ?
                    <Stack width={is500 ? "35vh" : '25rem'} height={'calc(100vh - 4rem)'} justifyContent={'center'} marginRight={'auto'} marginLeft={'auto'}>
                        <Lottie animationData={loadingAnimation} />
                    </Stack>
                    :
                    <>
                        <motion.div style={{ position: "fixed", backgroundColor: "white", height: "100vh", padding: '1rem', overflowY: "scroll", width: is500 ? "100vw" : "30rem", zIndex: 500 }} variants={{ show: { left: 0 }, hide: { left: -500 } }} initial={'hide'} transition={{ ease: "easeInOut", duration: .7, type: "spring" }} animate={isProductFilterOpen === true ? "show" : "hide"}>

                            {/* fitlers section */}
                            <Stack mb={'5rem'} sx={{ scrollBehavior: "smooth", overflowY: "scroll" }}>


                                <Typography variant='h4'>New Arrivals</Typography>


                                <IconButton onClick={handleFilterClose} style={{ position: "absolute", top: 15, right: 15 }}>
                                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                                        <ClearIcon fontSize='medium' />
                                    </motion.div>
                                </IconButton>


                                <Stack rowGap={2} mt={4} >
                                    <Typography sx={{ cursor: "pointer" }} variant='body2'>Iphone</Typography>
                                    <Typography sx={{ cursor: "pointer" }} variant='body2'>Oneplus Tab</Typography>
                                    <Typography sx={{ cursor: "pointer" }} variant='body2'>Headphones</Typography>
                                    <Typography sx={{ cursor: "pointer" }} variant='body2'>Puma Shoe</Typography>
                                    <Typography sx={{ cursor: "pointer" }} variant='body2' > Hp Laptop</Typography>
                                </Stack>

                                {/* brand filters */}
                                {/* <Stack mt={2}>
                                    <Accordion>
                                        <AccordionSummary expandIcon={<AddIcon />} aria-controls="brand-filters" id="brand-filters" >
                                            <Typography>Brands</Typography>
                                        </AccordionSummary>

                                        <AccordionDetails sx={{ p: 0 }}>
                                        <FormGroup>
                {brands?.map((brand) => (
                    <motion.div key={brand._id} style={{ width: "fit-content" }} whileHover={{ x: 5 }} whileTap={{ scale: 0.9 }}>
                        <FormControlLabel
                            sx={{ ml: 1 }}
                            control={
                                <motion.div whileHover={{ scale: 1.1 }}>
                                    <Checkbox onChange={handleBrandFilters} value={brand._id} />
                                </motion.div>
                            }
                            label={brand.name}
                        />
                    </motion.div>
                ))}
            </FormGroup>
                                        </AccordionDetails>
                                    </Accordion>
                                </Stack> */}
<Stack mt={2}>
    <Accordion>
        <AccordionSummary 
            expandIcon={<AddIcon />} 
            aria-controls="brand-filters" 
            id="brand-filters"
        >
            <Typography>Brands</Typography>
        </AccordionSummary>

        <AccordionDetails sx={{ p: 0 }}>
            <FormGroup>
                {brands?.map((brand) => (
                    <motion.div 
                        key={brand._id}  
                        style={{ width: "fit-content" }} 
                        whileHover={{ x: 5 }} 
                        whileTap={{ scale: 0.9 }}
                    >
                        <FormControlLabel
                            sx={{ ml: 1 }}
                            control={
                                <motion.div whileHover={{ scale: 1.1 }}>
                                    <Checkbox 
                                        onChange={handleBrandFilters} 
                                        value={brand._id} 
                                        checked={filters.brand?.includes(brand._id)} 
                                    />
                                </motion.div>
                            }
                            label={brand.name}
                        />
                    </motion.div>
                ))}
            </FormGroup>
        </AccordionDetails>
    </Accordion>
</Stack>





                                {/* category filters */}


                                
                             
                                 <Stack mt={2}>
                                    <Accordion>
                                        <AccordionSummary expandIcon={<AddIcon />} aria-controls="brand-filters" id="brand-filters" >
                                            <Typography>Category</Typography>
                                        </AccordionSummary>

                                        <AccordionDetails sx={{ p: 0 }}>
                                           
                                             <FormGroup>
                {categories?.map((category) => (
                    <motion.div key={category._id} style={{ width: "fit-content" }} whileHover={{ x: 5 }} whileTap={{ scale: 0.9 }}>
                        <FormControlLabel
                            sx={{ ml: 1 }}
                            control={
                                <motion.div whileHover={{ scale: 1.1 }}>
                                    <Checkbox onChange={handleCategoryFilters} value={category._id} />
                                </motion.div>
                            }
                            label={category.name}
                        />
                    </motion.div>
                ))}
            </FormGroup>
                                        </AccordionDetails>
                                    </Accordion>
                                </Stack>
                            </Stack>

                        </motion.div>

                        <Stack mb={'3rem'}> 
                     

 


                            {/* banners section */}
                            {
                                !is600 &&

                                <Stack sx={{ width: "100%", height: is800 ? "300px" : is1200 ? "400px" : "500px" }}>
                                    <ProductBanner images={bannerImages} />
                                </Stack>
                            }

                            {/* products */}
                            <Stack rowGap={5} mt={is600 ? 2 : 0}>

                                {/* sort options */}
                                <Stack flexDirection={'row'} mr={'2rem'} justifyContent={'flex-end'} alignItems={'center'} columnGap={5}>

                                    <Stack alignSelf={'flex-end'} width={'12rem'}>
                                        <FormControl fullWidth>
                                            <InputLabel id="sort-dropdown">Sort</InputLabel>
                                            <Select
                                                variant='standard'
                                                labelId="sort-dropdown"
                                                label="Sort"
                                                onChange={(e) => setSort(e.target.value)}
                                                value={sort}
                                            >
                                                <MenuItem bgcolor='text.secondary' value={null}>Reset</MenuItem>
                                                {
                                                    sortOptions.map((option) => (
                                                        <MenuItem key={option} value={option}>{option.name}</MenuItem>
                                                    ))
                                                }
                                            </Select>
                                        </FormControl>
                                    </Stack>

                                </Stack>

                              








<Box
    display="grid"
    gridTemplateColumns="repeat(auto-fit, minmax(300px, 1fr))"
    gap={is700 ? 2 : 3}
>
    {products?.length > 0 ? (
        products.map((product) => {
            
            let uniqueKey;
                    if (product._id) {
                        uniqueKey = product._id;
                    } else {
                        if (!uuidMapRef.current.has(product)) {
                            uuidMapRef.current.set(product, uuidv4());
                        }
                        uniqueKey = uuidMapRef.current.get(product);
                    }


            return (
                <Box key={uniqueKey} display="flex" justifyContent="center">
                    <ProductCard
                        id={product._id}
                        title={product.title}
                        thumbnail={product.thumbnail}
                        brand={product.brand?.name || "Unknown Brand"}
                        price={product.price}
                        discountPercentage={product.discountPercentage}
                        handleAddRemoveFromWishlist={handleAddRemoveFromWishlist}
                    />
                </Box>
            );
        })
    ) : (
        <Typography align="center" color="textSecondary">
            No products available
        </Typography>
    )}
</Box>


                                
                                

<Stack spacing={5}>
     
      <div>Selected Page: {page}</div>

     
      <Pagination
        count={9} 
        // variant="outlined"
        color="primary" 
        shape="rounded"
        page={page} 
       
        onChange={handlePageChange} 
      />
    </Stack>
  

 

                                </Stack>

                            </Stack>
                     

                        
                    </>
            }

        </>
    )

}

