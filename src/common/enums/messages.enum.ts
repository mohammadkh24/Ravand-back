export enum UserMessages {
  USER_CREATED = 'کاربر با موفقیت ایجاد شد.',
  USER_FOUND = 'اطلاعات کاربر با موفقیت دریافت شد.',
  USER_UPDATED = 'اطلاعات کاربر با موفقیت ویرایش شد.',
  USER_NOT_FOUND = 'کاربر موردنظر یافت نشد.',
  USER_EMAIL_ALREADY_EXISTS = 'این ایمیل قبلاً ثبت شده است.',
}

export enum creatorProfileMessages {
  CREATOR_PROFILE_CREATED = 'پروفایل تولیدکننده محتوا با موفقیت ایجاد شد.',
  CREATOR_PROFILE_FOUND = 'پروفایل تولیدکننده محتوا با موفقیت دریافت شد.',
  CREATOR_PROFILE_UPDATED = 'پروفایل تولیدکننده محتوا با موفقیت ویرایش شد.',
  CREATOR_PROFILE_DELETED = 'پروفایل تولیدکننده محتوا با موفقیت حذف شد.',
  CREATOR_PROFILE_NOT_FOUND = 'پروفایل تولیدکننده محتوا یافت نشد.',
  CREATOR_PROFILE_ALREADY_EXISTS = 'برای این کاربر قبلاً پروفایل ایجاد شده است.',
}

export enum AuthMessages {
  REGISTER_SUCCESS = 'ثبت‌نام با موفقیت انجام شد.',
  LOGIN_SUCCESS = 'با موفقیت وارد شدید.',
  INVALID_CREDENTIALS = 'ایمیل یا رمز عبور اشتباه است.',
  EMAIL_ALREADY_EXISTS = 'این ایمیل قبلاً ثبت شده است.',
  UNAUTHORIZED = 'برای دسترسی به این بخش ابتدا وارد شوید.',
}

export enum socialPageMessages {
  SOCIAL_PAGE_CREATED = 'صفحه اجتماعی با موفقیت ایجاد شد.',
  SOCIAL_PAGE_FOUND = 'اطلاعات صفحه اجتماعی با موفقیت دریافت شد.',
  SOCIAL_PAGE_UPDATED = 'صفحه اجتماعی با موفقیت ویرایش شد.',
  SOCIAL_PAGE_DELETED = 'صفحه اجتماعی با موفقیت حذف شد.',
  SOCIAL_PAGE_NOT_FOUND = 'صفحه اجتماعی موردنظر یافت نشد.',
  SOCIAL_PAGE_ALREADY_EXISTS = 'این صفحه اجتماعی قبلاً برای کاربر ثبت شده است.',
}

export enum pageSnapshotMessages {
  PAGE_SNAPSHOT_CREATED = 'آمار صفحه اجتماعی با موفقیت ثبت شد.',
  PAGE_SNAPSHOT_FOUND = 'اطلاعات آمار صفحه اجتماعی با موفقیت دریافت شد.',
  PAGE_SNAPSHOT_UPDATED = 'آمار صفحه اجتماعی با موفقیت ویرایش شد.',
  PAGE_SNAPSHOT_DELETED = 'آمار صفحه اجتماعی با موفقیت حذف شد.',
  PAGE_SNAPSHOT_NOT_FOUND = 'آمار ثبت‌شده موردنظر یافت نشد.',
}

export enum contentItemMessages {
  CONTENT_ITEM_CREATED = 'محتوا با موفقیت ثبت شد.',
  CONTENT_ITEMS_FOUND = 'فهرست محتواها با موفقیت دریافت شد.',
  CONTENT_ITEM_FOUND = 'اطلاعات محتوا با موفقیت دریافت شد.',
  CONTENT_ITEM_UPDATED = 'محتوا با موفقیت ویرایش شد.',
  CONTENT_ITEM_DELETED = 'محتوا با موفقیت حذف شد.',
  CONTENT_ITEM_NOT_FOUND = 'محتوای موردنظر یافت نشد.',
}

export enum contentMetricSnapshotMessages {
  CONTENT_METRIC_SNAPSHOT_CREATED = 'آمار محتوا با موفقیت ثبت شد.',
  CONTENT_METRIC_SNAPSHOTS_FOUND = 'تاریخچه آمار محتوا با موفقیت دریافت شد.',
  CONTENT_METRIC_SNAPSHOT_FOUND = 'اطلاعات آمار محتوا با موفقیت دریافت شد.',
  CONTENT_METRIC_SNAPSHOT_UPDATED = 'آمار محتوا با موفقیت ویرایش شد.',
  CONTENT_METRIC_SNAPSHOT_DELETED = 'آمار محتوا با موفقیت حذف شد.',
  CONTENT_METRIC_SNAPSHOT_NOT_FOUND = 'رکورد آمار موردنظر یافت نشد.',
}
