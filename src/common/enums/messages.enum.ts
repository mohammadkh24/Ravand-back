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

export enum analysisRunMessages {
  ANALYSIS_RUN_CREATED = 'درخواست تحلیل با موفقیت ثبت شد.',
  ANALYSIS_RUNS_FOUND = 'فهرست تحلیل‌ها با موفقیت دریافت شد.',
  ANALYSIS_RUN_FOUND = 'اطلاعات تحلیل با موفقیت دریافت شد.',
  ANALYSIS_RUN_NOT_FOUND = 'تحلیل موردنظر یافت نشد.',
  ANALYSIS_RUN_ALREADY_STARTED = 'این تحلیل قبلاً شروع شده یا در وضعیت انتظار نیست.',
  ANALYSIS_RUN_CANNOT_COMPLETE = 'این تحلیل در وضعیت قابل تکمیل قرار ندارد.',
  ANALYSIS_RUN_FAILED = 'اجرای تحلیل با خطا مواجه شد.',
}

export enum metricResultMessages {
  METRIC_RESULTS_CREATED = 'نتایج تحلیل با موفقیت ثبت شدند.',
  METRIC_RESULTS_FOUND = 'فهرست نتایج تحلیل با موفقیت دریافت شد.',
  METRIC_RESULT_FOUND = 'اطلاعات نتیجه تحلیل با موفقیت دریافت شد.',
  METRIC_RESULT_NOT_FOUND = 'نتیجه تحلیل موردنظر یافت نشد.',
  ANALYSIS_RUN_NOT_FOUND = 'اجرای تحلیل موردنظر یافت نشد.',
  ANALYSIS_RUN_NOT_RUNNING = 'ثبت نتایج فقط برای تحلیل در حال اجرا امکان‌پذیر است.',
}

export enum insightMessages {
  INSIGHTS_CREATED = 'بینش‌های تحلیلی با موفقیت ثبت شدند.',
  INSIGHTS_FOUND = 'فهرست بینش‌های تحلیلی با موفقیت دریافت شد.',
  INSIGHT_FOUND = 'اطلاعات بینش تحلیلی با موفقیت دریافت شد.',
  INSIGHT_NOT_FOUND = 'بینش تحلیلی موردنظر یافت نشد.',
  ANALYSIS_RUN_NOT_FOUND = 'اجرای تحلیل موردنظر یافت نشد.',
  ANALYSIS_RUN_NOT_RUNNING = 'ثبت بینش فقط برای تحلیل در حال اجرا امکان‌پذیر است.',
}

export enum recommendationMessages {
  RECOMMENDATIONS_CREATED = 'پیشنهادها با موفقیت ثبت شدند.',
  RECOMMENDATIONS_FOUND = 'فهرست پیشنهادها با موفقیت دریافت شد.',
  RECOMMENDATION_FOUND = 'اطلاعات پیشنهاد با موفقیت دریافت شد.',
  RECOMMENDATION_NOT_FOUND = 'پیشنهاد موردنظر یافت نشد.',
  ANALYSIS_RUN_NOT_FOUND = 'اجرای تحلیل موردنظر یافت نشد.',
  ANALYSIS_RUN_NOT_RUNNING = 'ثبت پیشنهاد فقط برای تحلیل در حال اجرا امکان‌پذیر است.',
}

export enum recommendationFeedbackMessages {
  RECOMMENDATION_FEEDBACK_CREATED = 'بازخورد پیشنهاد با موفقیت ثبت شد.',
  RECOMMENDATION_FEEDBACK_FOUND = 'اطلاعات بازخورد با موفقیت دریافت شد.',
  RECOMMENDATION_FEEDBACK_UPDATED = 'بازخورد پیشنهاد با موفقیت به‌روزرسانی شد.',
  RECOMMENDATION_FEEDBACK_NOT_FOUND = 'بازخورد موردنظر یافت نشد.',
  RECOMMENDATION_NOT_FOUND = 'پیشنهاد موردنظر یافت نشد.',
  RECOMMENDATION_FEEDBACK_ALREADY_EXISTS = 'برای این پیشنهاد قبلاً بازخورد ثبت شده است.',
  RECOMMENDATION_FEEDBACK_INVALID_STATUS = 'وضعیت انتخاب‌شده برای این عملیات معتبر نیست.',
}

export enum adminMessages {
  ADMIN_DASHBOARD_OVERVIEW_FOUND = 'اطلاعات داشبورد مدیریت با موفقیت دریافت شد.',
}
