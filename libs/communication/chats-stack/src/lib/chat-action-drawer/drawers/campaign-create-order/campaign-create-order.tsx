import React, { useEffect, useRef, useState } from "react";
import { DrawerWrapper } from "../../drawer-wrapper";
import { closeChatActionDrawer, dispatch, getChatActionDrawer, getPrincipalWorkspaceDetails, getSelectedPrincipalAccount, useAddItemsToOrderMutation, useAppSelector, useCheckoutOrdersMutation, useGetProductsListMutation, useLazyGetProductsByBuyerQuery, useUpdateActiveOrderItemMutation } from "@zonofi/seller-rtk-store";
import { Avatar } from '@zonofi/chats-web';
import { COMMS_SVGS } from '../../../assets';
import { getCurrentChannel } from '@zonofi/seller-rtk-store';
import { colors, ThemeContext, NewSwitchTabs, Theme } from '@zonofi/shared';
import './campaign-create-order.scss';
import { white } from "react-native-paper/lib/typescript/styles/colors";
import { FormattedProduct, useCreateOrder } from "./hooks/use-create-order";
import { CreateOrderWorkbook } from "../../../create-order-workbook/create-order-workbook";
import { ZoButton } from "@zonofi/zo-components";

const getCategoryStyles = (category: string) => {
    switch (category) {
        case 'Masala':
            return { backgroundColor: '#ceeaf9', color: '#164b68' };
        case 'Sprinkler':
            return { backgroundColor: '#e3d0ff', color: '#3f1b73' };
        case 'Chaat':
            return { backgroundColor: '#ffebc2', color: '#734d00' };
        default:
            return { backgroundColor: '#D3D3D3', color: '#333333' };
    }
};

interface InputFieldProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  theme: Theme;
  placeholder?: string;
  inputRef?: React.RefObject<HTMLInputElement>;
  onKeyDown?: (e: React.KeyboardEvent) => void;
  onPressEnter?: () => void;
}

const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  theme,
  placeholder,
  inputRef,
  onKeyDown,
  onPressEnter
}) => {
  return (
    <div
      style={{
        display: 'flex',
        backgroundColor: '#FFFFFF',
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#DCDFE4',
        borderStyle: 'solid',
        alignItems: 'center',
        padding: '8px 12px',
        width: '100%'
      }}
    >
      <COMMS_SVGS.Search
        style={{ width: "20px", height: "20px", marginRight: "8px" }}
      />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        onKeyUp={(e) => {
            if(e.key === 'Enter'){
                onPressEnter && onPressEnter()
            }
        }}
        placeholder={placeholder}
        style={{
          border: 'none',
          width: '100%',
          background: 'inherit',
          ...theme.fontConfig.regular
        }}
        className="comms-font-size-small"
      />
      {value && (
        <COMMS_SVGS.CloseCross
          style={{
            width: "12px",
            height: "12px",
            cursor: "pointer",
            color: '#ffffff',
            background: '#8c8c8c',
            padding: '4px',
            borderRadius: '50px',
          }}
          onClick={() => onChange({ target: { value: '' } } as React.ChangeEvent<HTMLInputElement>)}
        />
      )}
    </div>
  );
};

export const CampaignCreateOrder: React.FC = () => {
    const { theme } = React.useContext(ThemeContext);
    const [tab, setTab] = React.useState(0);
    const actionDrawer = useAppSelector(getChatActionDrawer);
    const isOpen = actionDrawer?.open;

    const [isSearchBoxVisible, setIsSearchBoxVisible] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();

    const { productsList, campaignName } = useCreateOrder();


        const orderList = productsList;

    const [filteredResults, setFilteredResults] = useState(orderList);
    const [isMicrophonePopupVisible, setIsMicrophonePopupVisible] = useState(false);
    const [isDropdownVisible, setIsDropdownVisible] = useState(false);
    const [cartItems, setCartItems] = useState<FormattedProduct[]>([]);

    const onCloseDrawer = () => {
        dispatch(closeChatActionDrawer());
    }
    const toggleSearchBox = () => {
        setIsSearchBoxVisible(!isSearchBoxVisible);
    };
    const toggleMicrophonePopup = () => {
        setIsMicrophonePopupVisible(!isMicrophonePopupVisible);
    };
    const closeMicrophonePopup = () => {
        setIsMicrophonePopupVisible(false);
    };

    const inputRef = useRef<HTMLInputElement>(null);
    useEffect(() => {
        if (isSearchBoxVisible && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isSearchBoxVisible]);
    // search
    const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const query = e.target.value.toLowerCase();
        setSearchQuery(query);

        if (query) {
            const results = orderList.filter(
                (item) =>
                    item.title.toLowerCase().includes(query) ||
                    item.category.some((cat) => cat?.toLowerCase().includes(query))
            );
            // setFilteredResults(results);
        } else {
            // setFilteredResults(orderList); // Reset to full list if query is empty
        }
    };

    

    // dropdown
    const handleDropdownToggle = () => {
        setIsDropdownVisible(!isDropdownVisible);
    };

    const closeDropdown = () => {
        setIsDropdownVisible(false);
    };

    // Close dropdown if clicked outside
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setFilteredResults(orderList)
    }, [orderList])

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                closeDropdown();
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const tabs = [
        { tabName: '', tabIcon: COMMS_SVGS.OrderNotepad },
        { tabName: '', tabIcon: COMMS_SVGS.FreeProduct },
        { tabName: 'All Products', tabIcon: '' },
    ];

    const tableRefs = useRef<(HTMLTableRowElement | null)[]>([]);
    const [activeRow, setActiveRow] = useState(0);

    useEffect(() => {
        if (tableRefs.current[activeRow]) {
            tableRefs.current[activeRow]?.focus();
        }
    }, [activeRow, filteredResults]);


    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Tab" && !e.shiftKey) {
            e.preventDefault();
            setActiveRow((prev) => (prev + 1 < filteredResults.length ? prev + 1 : prev));
        } else if (e.key === "Tab" && e.shiftKey) {
            e.preventDefault();
            setActiveRow((prev) => (prev > 0 ? prev - 1 : prev));
        }
    };

    console.log(orderList, 'orderList')
    const [cartItemInProcess, setCartItemInProcess] = useState<FormattedProduct | null>(null);
    
    const [addItemToActiveOrder, addItemToActiveOrderResponse] = useUpdateActiveOrderItemMutation();
    const [removeItemFromActiveOrder, removeItemFromActiveOrderResponse] = useUpdateActiveOrderItemMutation();

    const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
    const currentChannel = useAppSelector(getCurrentChannel);
    const handleAddToCart = (product: FormattedProduct) => {
        addItemToActiveOrder({
            sellerWorkspaceId: selectedPrincipal?.sellerId,
            body: {
              customerId: currentChannel?.customerId || '',
              sellerWorkspaceId: selectedPrincipal?.sellerId,
              lines: [{
                productVariantId: Number(product.id),
                quantity: 1,
                operator: 'add',
              }],
            },
          });
          setCartItemInProcess(product)
       
    }
    const [poFileIds, setPoFileIds] = useState<string[]>([]);
    React.useEffect(() => {
        if (addItemToActiveOrderResponse.isSuccess) {
            cartItemInProcess && setCartItems([...cartItems, cartItemInProcess])
            setPoFileIds(addItemToActiveOrderResponse.data.orders?.map((order) => order.pofileId.toString()))
        }
    }, [addItemToActiveOrderResponse])

    const handleRemoveFromCart = (product: FormattedProduct) => {
        removeItemFromActiveOrder({
            sellerWorkspaceId: selectedPrincipal?.sellerId,
            body: {
              customerId: currentChannel?.customerId || '',
              sellerWorkspaceId: selectedPrincipal?.sellerId,
              lines: [{
                productVariantId: Number(product.id),
                quantity: 1,
                operator: 'remove',
              }],
            },
          });
    }

    React.useEffect(() => {
        if (removeItemFromActiveOrderResponse.isSuccess) {
            setCartItems(cartItems.filter((item) => item.id !== cartItemInProcess?.id))
                setPoFileIds(removeItemFromActiveOrderResponse.data.orders?.map((order) => order.pofileId.toString()))
        }
    }, [removeItemFromActiveOrderResponse])

    const [checkout, checkoutResponse] = useCheckoutOrdersMutation();

    React.useEffect(() => {
        if (checkoutResponse.isSuccess) {
         dispatch(closeChatActionDrawer())
        }
    }, [checkoutResponse.isSuccess])

    React.useEffect(() => {
        if (tab === 2) {
            fetchProducts({
                workspaceId: selectedPrincipal?.sellerId,
                params: {
                    pageNo: 1,
                    pageSize: 40,
                    customerId: currentChannel?.customerId,
                    // cfaIds: [data?.cfaId],
                },
                body: {
                    searchKey: searchQuery, 
                },
            })
        }
        if(tab === 1) {
            setFilteredResults(orderList)
        }
    }, [tab])

    React.useEffect(() => {
        if (fetchProductsResponse.isSuccess) {
            const formattedProducts: FormattedProduct[] = fetchProductsResponse.data.products.map(product => ({
                id: product.id.toString(),
                title: product.productVariants?.[0]?.name ?? '',
                price: product.productVariants?.[0]?.MRP ? product.productVariants[0].MRP / 100 : 0,
                category: product.productVariants?.[0]?.categories?.map(cat => cat.categoryName) || [],
                offer: null,
                discount: null
            }));
            setFilteredResults(formattedProducts);
        }
    }, [fetchProductsResponse.isSuccess]);

    React.useEffect(() => {
        if(tab === 2){
            fetchProducts({
                workspaceId: selectedPrincipal?.sellerId,
                params: {
                    pageNo: 1,
                    pageSize: 40,
                    customerId: currentChannel?.customerId,
                },
                body: {
                    searchKey: searchQuery, 
                },
            })
        }
    }, [searchQuery])


    return (
        <DrawerWrapper open={isOpen} onClose={onCloseDrawer} width={'62%'}>
            <div
                className="chat-drawer-main create-order-product-list-section"
                style={{ background: '#ECF0F4' }}
            >
                <div className="header">
                    <div className="headerleft_section">
                        <div className="title">
                            <span className="head" style={theme.fontConfig.semiBold}>
                                Create Order for 
                               
                            </span>
                        </div>
                        <div className="switch-tab-button-container">
                            <NewSwitchTabs
                                tabs={tabs}
                                selectedTab={tab}
                                setSelectedTab={setTab}
                                tabButtonStyle={{
                                    minWidth: 130,
                                    marginRight: 15,
                                    height: 40,
                                }}
                            />
                        </div>
                    </div>
                   {tab === 2 && <div className="create-order-action-btn" style={theme.fontConfig.regular}>
                        <div className="search">
                            {isSearchBoxVisible ? (
                                <div className="search-box" style={theme.fontConfig.regular}>
                                    <InputField
                                        value={searchQuery}
                                        onChange={handleSearchInputChange}
                                        theme={theme}
                                        placeholder="Search with product name"
                                        inputRef={inputRef}
                                        onPressEnter={() => {
                                            setIsSearchBoxVisible(false)
                                        }}
                                        onKeyDown={e => {
                                            if(e.key === 'Enter'){
                                                setIsSearchBoxVisible(false)
                                            }
                                        }}
                                    />
                                    <span className="enter_search">
                                        Enter to search
                                        <COMMS_SVGS.SearchEnterKey />
                                    </span>
                                </div>
                            ) : (
                                <span className="searchIcon">
                                    <COMMS_SVGS.Search
                                        className="searchIcon__svg"
                                        style={{ cursor: "pointer", width: "20px", height: "20px" }}
                                        onClick={toggleSearchBox}
                                    />
                                </span>
                            )}
                        </div>
                        {searchQuery && (
                            <div className="search-results">
                                <p>
                                    {filteredResults.length} result(s) found for "{searchQuery}"
                                </p>
                                <ul>
                                    {filteredResults.map((item) => (
                                        <li key={item.id} className="result-item">
                                            <span>{item.title}</span>
                                            {/* <span>₹{item.price}</span> */}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <div className="microphone">
                            {isMicrophonePopupVisible ? (
                                <div className="microphone-popup">
                                    <div className="microphone-popup-content">
                                        <div className="left">
                                            <span style={theme.fontConfig.semiBold}>Speak Now</span>
                                        </div>
                                        <div className="middle">
                                            <span className="speakerImg">
                                                <COMMS_SVGS.MicrophoneIcon style={{ width: '48px', height: '48px' }} />
                                            </span>
                                            <span style={theme.fontConfig.semiBold}>Listening...</span>
                                        </div>
                                        <div className="right" onClick={closeMicrophonePopup}>
                                            <COMMS_SVGS.CloseCross style={{ cursor: 'pointer', width: '16px', height: '16px' }} />
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <span className="microphoneIcon">
                                    <COMMS_SVGS.Microphone
                                        style={{ cursor: 'pointer', width: '24px', height: '24px' }}
                                        onClick={toggleMicrophonePopup}
                                    />
                                </span>
                            )}
                        </div>
                        <div className="addimage">
                            {/* <COMMS_SVGS.AddImage
                                style={{ cursor: 'pointer', width: '24px', height: '24px' }}
                            /> */}
                            <div
                                className={`addimage-container ${isDropdownVisible ? "active" : ""}`}
                                ref={dropdownRef}
                            >
                                <COMMS_SVGS.AddImage
                                    style={{
                                        cursor: "pointer",
                                        width: "24px",
                                        height: "24px",
                                        backgroundColor: isDropdownVisible ? "#EBF6FD" : "transparent",
                                    }}
                                    onClick={handleDropdownToggle}
                                />
                                {isDropdownVisible && (
                                    <div className="dropdown">
                                        <div
                                            className="dropdown-item"
                                            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#EBF6FD")}
                                            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                                            onClick={() => console.log("Upload Image Clicked")}
                                        >
                                            <COMMS_SVGS.ImageUploadIcon style={{ marginRight: "8px" }} />
                                            Upload Image
                                        </div>
                                        <div
                                            className="dropdown-item"
                                            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#EBF6FD")}
                                            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                                            onClick={() => console.log("Upload File Clicked")}
                                        >
                                            <COMMS_SVGS.ImageFileIcon style={{ marginRight: "8px" }} />
                                            Upload File
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                        {/* <div className="cart">
                            <COMMS_SVGS.Cart
                                style={{ cursor: 'pointer', width: '24px', height: '24px' }}
                            />
                            <span className="cart_count" style={theme.fontConfig.bold}>{cartItems.length}</span>
                        </div> */}
                        <div className="keyboard">
                            <COMMS_SVGS.Keyboard
                                style={{ cursor: 'pointer', width: '24px', height: '24px' }}
                            />
                        </div>
                        <div className="close">
                            <COMMS_SVGS.CloseCross
                                // color={colors.gray.primary}
                                onClick={onCloseDrawer}
                                style={{ cursor: 'pointer' }}
                            />
                        </div>

                    </div>}

                </div>
                <div className="divider" />
                {tab === 0 ? <CreateOrderWorkbook /> :
                <>
                <div className="create-order-product-list-header" style={theme.fontConfig.semiBold}>
                    <span className="dhamakaSale"> <COMMS_SVGS.CampaignSaleIcon /> {campaignName}</span>
                </div>

                <div style={{ width: '100%', height: '100%', overflow: 'auto' }}>
                    <div className="createOrderList">
                        <table className="order-table" style={theme.fontConfig.regular}>
                            <thead style={theme.fontConfig.bold}>
                                <tr>
                                    <th>Product Title</th>
                                    <th>Price</th>
                                    <th style={{ paddingLeft: 28 }}>Action</th>
                                </tr>
                            </thead>
                            <tbody onKeyDown={handleKeyDown}>
                                {filteredResults.map((product, index) => (
                                    <tr
                                        key={product.id}
                                        ref={(el) => (tableRefs.current[index] = el)}
                                        tabIndex={0}
                                        onKeyDown={handleKeyDown}
                                        className={activeRow === index ? "active-row" : ""}
                                    >
                                        <td>
                                            <div className="product-info">
                                                <span className="product-image">
                                                    <COMMS_SVGS.ProductImage />
                                                </span>
                                                <div className="product-content-section">
                                                    <div className="product-title" style={theme.fontConfig.semiBold}>{product.title}</div>
                                                    <div className="product-category-section">
                                                        {product.category.map((cat, index) => {
                                                            const { backgroundColor, color } = getCategoryStyles(cat);
                                                            return (
                                                                <span className="product-category"
                                                                    key={index}
                                                                    style={{
                                                                        backgroundColor,
                                                                        color,
                                                                        marginRight: '5px',
                                                                    }}
                                                                >
                                                                    {cat}
                                                                </span>
                                                            );
                                                        })}
                                                    </div>
                                                    <div className="product-offer">
                                                        {product.offer ? (
                                                            <>
                                                                <COMMS_SVGS.FreeOffer />
                                                                <span className="offer">{product.offer}</span>
                                                            </>
                                                        ) : product.discount ? (
                                                            <>
                                                                <COMMS_SVGS.DiscountOffer />
                                                                <span className="discount">{product.discount}</span>
                                                            </>
                                                        ) : null}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="product-price" style={theme.fontConfig.semiBold}>₹{product.price}</td>
                                        <td className="product-action">
                                            { !cartItems.find((item) => item.id === product.id) ? <button onClick={() => handleAddToCart(product)} className="add-to-cart-btn" style={theme.fontConfig.semiBold}>Add to Cart
                                                <span className="carticon">
                                                    {activeRow === index ? <COMMS_SVGS.Rightarrow /> : <COMMS_SVGS.RightArrowCart />}
                                                </span>
                                            </button> : <button onClick={() => handleRemoveFromCart(product)} className="add-to-cart-btn" style={theme.fontConfig.semiBold}>Remove
                                                <span className="carticon">
                                                   <COMMS_SVGS.DeleteIcon />
                                                </span>
                                            </button>}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="footer-container" style={theme.fontConfig.regular}>
                    <div className="footerLeftContent">
                        <div className="sku">
                            <span className="title">SKUs</span>
                            <span className="count">{cartItems.length}</span>
                        </div>
                        <div className="items">
                            <span className="title">Items</span>
                            <span className="count">{cartItems.length}</span>
                        </div>
                        <div className="hline">|</div>
                        <div className="totalOrderValue">
                            <span className="title">Total Order Value</span>
                            <span className="value">₹ {cartItems.reduce((acc, product) => acc + product.price, 0)}</span>
                        </div>
                        <div className="minus">-</div>
                        <div className="schemeSaving">
                            <span className="title">Scheme Savings</span>
                            <span className="value">₹ 0
                                <span className="discount" style={theme.fontConfig.semiBold}><COMMS_SVGS.AddIcon />Discount</span>
                            </span>
                        </div>
                        <div className="equal">=</div>
                        <div className="netOrderValue">
                            <span className="title">Net Order Value</span>
                            <span className="value">₹ {cartItems.reduce((acc, product) => acc + product.price, 0)} <COMMS_SVGS.InfoIconValue /></span>
                        </div>
                        <div className="hline">|</div>
                    </div>
                    <ZoButton 
                    onClick={() => checkout({
                        sellerWorkspaceId: selectedPrincipal?.sellerId,
                        customerId: currentChannel?.customerId || '',
                        poFileIds: poFileIds.map((id) => id.toString()),
                      })}
                   type="submit"
                    size="medium"
                    variant="primary"
                    label="Place Order"
                    disabled={poFileIds.length === 0}
                    />
                    
                    
                </div>
                </>}
            </div>
        </DrawerWrapper>
    )
}