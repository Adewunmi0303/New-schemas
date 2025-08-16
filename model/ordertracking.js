const mongoose = require ('mongoose');

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true},
    quantitiy: { type: Number, required: true, min: 1},
    priceMonor: { type: Number, required: true},
    variantSku: { type: String, trim: true},
  },
  { _id: false}
);

const trackingEventSchema = new mongoose.Schema(
  {
    status: {
    type: String,
    enum: [
      'pending',
      'confirmed',
      'processing',
      'shipped',
      'out-for-delivery',
      'delivered',
      'cancelled',
    ],
    required: true,
    },
    note: { type: String, trim: true },
    location: { type: String, trim: true},
    date: { type: Date, default: Date.now},
    notificationSent: { type: Boolean, default: false},
  },
  { _id: false}
);

const orderSchema = new mongoose.Schema(
  {
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    shop: { type: mongoose.Schema.Types.ObjectId, ref: 'Shop', required: true },
      // Items
    items: [orderItemSchema],
    totalMinor: { type: Number, required: true },
    currency: { type: String, default: 'NGN'},

    // Contact Info for Confirmation
    customerEmail: { type: String, trim: true, lowercase: true},
    customerPhone: { type: String, trim: true }, // Whatsapp number

    // Order Confirmation
    isConfirmed: { type: Boolean, default: false},
    confirmationMethod: {
      type: String,
      enum: [ 'email', 'whatsapp', 'manual' ],
      default: 'email',
    },
    confirmationCode: { type: String, trim: true},// optional Otp code
    confirmationSentAt: { type: Date},
    
    // Tracking Links
    trackingLink: { type: String, trim: true}, 
    tracking: [ trackingEventSchema],
    currentStatus: {
      type: String,
      enum: [
              'pending',
              'confirmed',
              'processing',
              'shipped',
              'out-for-delivery',
              'delivered',
              'cancelled',
      ],
      default: 'pending',
    },
     
    // Delivery Notification
    lastNotificationSentAt: { type: Date},
    deliveryEstimatedAt: { type: Date},
    deliveryAt: { type: Date},

    // Support info
    shippingAddress: {
         line1: String,
         city: String,
         state: String,
         country: { type: String, default: 'Nigeria'},
         postalCode: String,
    },
    shippingMethod: { type: String, trim: true },

    // Payment info
    paymentStatus: {
      type: String, 
      enum: [ 'unpaid', 'paid', 'failed', 'refunded'],
      default: 'unpaid',
    },
  },
  { timestamps: true}
);
orderSchema.index({ customer: 1, shop: 1, created: -1});

module.exports = mongoose.model('Order', orderSchema);